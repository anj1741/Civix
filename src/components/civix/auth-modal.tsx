"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HighlightButton } from "@/components/ui/highlight-button";
import { Mail, Lock, User, Phone, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { loginUser, registerUser, verifyOtpCode, resendOtpCode } from "@/lib/authService";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

interface AuthModalProps {
  open: boolean;
  defaultTab?: "login" | "register";
  onOpenChange: (open: boolean) => void;
  onAuthenticated: (user: { firstName: string; lastName: string; email: string }) => void;
}

export function AuthModal({ open, defaultTab = "login", onOpenChange, onAuthenticated }: AuthModalProps) {
  const [tab, setTab] = useState<"login" | "register">(defaultTab);
  const [showPassword, setShowPassword] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Registration form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");

  // Core auth states
  const [loading, setLoading] = useState(false);
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [otp, setOtp] = useState("");
  const [resendCountdown, setResendCountdown] = useState(0);

  // Reset states when modal is opened/closed
  useEffect(() => {
    if (!open) {
      setShowOtpScreen(false);
      setOtp("");
      setRegPassword("");
      setRegConfirmPassword("");
    }
  }, [open]);

  // Handle Resend Countdown timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCountdown > 0) {
      timer = setInterval(() => {
        setResendCountdown((c) => c - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [resendCountdown]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await loginUser({ email: loginEmail, password: loginPassword });
      toast.success(response.message || "Logged in successfully!");
      
      // Save details to localStorage
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));
      
      const fullName = response.user.fullName;
      const spaceIndex = fullName.indexOf(" ");
      let fName = fullName;
      let lName = "";
      if (spaceIndex !== -1) {
        fName = fullName.substring(0, spaceIndex);
        lName = fullName.substring(spaceIndex + 1);
      }

      onAuthenticated({
        firstName: fName,
        lastName: lName,
        email: response.user.email,
      });
      onOpenChange(false);
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.error || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    
    if (regPassword !== regConfirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    
    setLoading(true);
    try {
      const fullName = `${firstName} ${lastName}`.trim();
      const response = await registerUser({
        fullName,
        email: regEmail,
        password: regPassword,
        confirmPassword: regConfirmPassword,
      });
      toast.success(response.message || "OTP code sent to your email!");
      setShowOtpScreen(true);
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.error || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResendOtp() {
    setLoading(true);
    try {
      const response = await resendOtpCode(regEmail);
      toast.success(response.message || "Verification code resent successfully!");
      setResendCountdown(30); // 30s rate-limit
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.error || "Failed to resend verification code.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (otp.length !== 6) {
      toast.error("Please enter the 6-digit verification code.");
      return;
    }
    
    setLoading(true);
    try {
      const fullName = `${firstName} ${lastName}`.trim();
      const response = await verifyOtpCode({
        email: regEmail,
        otp,
        fullName,
        password: regPassword,
      });
      toast.success(response.message || "Email verified & account created!");
      
      // Save details to localStorage for persistence
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      onAuthenticated({
        firstName,
        lastName,
        email: response.user.email,
      });
      onOpenChange(false);
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.error || "Verification failed. Check your OTP.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden gap-0">
        {/* Header band — deep navy with reassuring government feel */}
        <div className="bg-[#0F4C81] px-6 pt-6 pb-5 text-white">
          <DialogHeader className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white/15 ring-1 ring-white/25">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <DialogTitle className="text-lg font-semibold tracking-tight" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                Secure Citizen Access
              </DialogTitle>
            </div>
            <DialogDescription className="text-white/75 text-sm" style={{ fontFamily: "var(--font-body), sans-serif" }}>
              Government of India · CIVIX Portal · Your data is encrypted end-to-end.
            </DialogDescription>
          </DialogHeader>
        </div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as "login" | "register")} className="w-full">
          <div className="px-6 pt-4">
            <TabsList className="grid w-full grid-cols-2 bg-[#F5F7FA]">
              <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:text-[#0F4C81] data-[state=active]:shadow-sm font-medium" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                Login
              </TabsTrigger>
              <TabsTrigger value="register" className="data-[state=active]:bg-white data-[state=active]:text-[#0F4C81] data-[state=active]:shadow-sm font-medium" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                Register
              </TabsTrigger>
            </TabsList>
          </div>

          {/* LOGIN */}
          <TabsContent value="login" className="px-6 pt-5 pb-6 mt-0">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="login-email" className="text-[13px] font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                  Email ID
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
                  <Input
                    id="login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="pl-9 bg-[#F5F7FA] border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20"
                    placeholder="you@example.in"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="login-password" className="text-[13px] font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                    Password
                  </Label>
                  <button type="button" className="text-[11px] font-medium text-[#4F9DDE] hover:underline" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="pl-9 pr-10 bg-[#F5F7FA] border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4F9DDE] hover:text-[#0F4C81]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <HighlightButton
                type="submit"
                disabled={loading}
                highlightColor="rgba(79, 157, 222, 0.45)"
                borderColor="rgba(79, 157, 222, 0.85)"
                className="w-full bg-[#0F4C81] hover:bg-[#0d4273] text-white font-semibold h-11 shadow-sm disabled:opacity-50" style={{ fontFamily: "var(--font-heading), sans-serif" }}
              >
                {loading ? "Signing in..." : "Sign in to CIVIX"}
              </HighlightButton>

              <p className="text-center text-xs text-[#2C3E50]/60 pt-1" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                By signing in you agree to the CIVIX Terms of Use & Privacy Policy.
              </p>
            </form>
          </TabsContent>

          {/* REGISTER */}
          <TabsContent value="register" className="px-6 pt-5 pb-6 mt-0">
            {showOtpScreen ? (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="text-sm font-semibold text-[#0F4C81]" style={{ fontFamily: "var(--font-heading), sans-serif" }}>
                    Email Verification Required
                  </h3>
                  <p className="text-xs text-[#2C3E50]/75 font-medium" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                    We sent a 6-digit verification code to
                    <br />
                    <span className="font-semibold text-[#0F4C81]">{regEmail}</span>
                  </p>
                </div>

                <div className="flex justify-center py-2">
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={(val) => setOtp(val)}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                <HighlightButton
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  highlightColor="rgba(79, 157, 222, 0.45)"
                  borderColor="rgba(79, 157, 222, 0.85)"
                  className="w-full bg-[#0F4C81] hover:bg-[#0d4273] text-white font-semibold h-11 shadow-sm disabled:opacity-50"
                  style={{ fontFamily: "var(--font-heading), sans-serif" }}
                >
                  {loading ? "Verifying..." : "Verify & Create Account"}
                </HighlightButton>

                <div className="flex items-center justify-between text-xs pt-1 px-1">
                  <button
                    type="button"
                    onClick={() => setShowOtpScreen(false)}
                    className="font-medium text-[#2C3E50]/60 hover:text-[#0F4C81] hover:underline cursor-pointer animate-pulse"
                    style={{ fontFamily: "var(--font-body), sans-serif" }}
                  >
                    Back to edit
                  </button>
                  <button
                    type="button"
                    disabled={loading || resendCountdown > 0}
                    onClick={handleResendOtp}
                    className="font-medium text-[#4F9DDE] hover:text-[#0F4C81] disabled:opacity-55 hover:underline cursor-pointer"
                    style={{ fontFamily: "var(--font-body), sans-serif" }}
                  >
                    {resendCountdown > 0 ? `Resend Code (${resendCountdown}s)` : "Resend Code"}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="first-name" className="text-[13px] font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                      First Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
                      <Input
                        id="first-name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="pl-9 bg-[#F5F7FA] border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20"
                        placeholder="Aarav"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="last-name" className="text-[13px] font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                      Last Name
                    </Label>
                    <Input
                      id="last-name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="bg-[#F5F7FA] border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20"
                      placeholder="Sharma"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="reg-email" className="text-[13px] font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
                    <Input
                      id="reg-email"
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="pl-9 bg-[#F5F7FA] border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20"
                      placeholder="you@example.in"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-[13px] font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                    Phone Number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-9 bg-[#F5F7FA] border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="reg-password" className="text-[13px] font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
                    <Input
                      id="reg-password"
                      type={showPassword ? "text" : "password"}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="pl-9 pr-10 bg-[#F5F7FA] border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="reg-confirm-password" className="text-[13px] font-medium text-[#2C3E50]" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4F9DDE]" />
                    <Input
                      id="reg-confirm-password"
                      type={showPassword ? "text" : "password"}
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      className="pl-9 pr-10 bg-[#F5F7FA] border-[#E1E7EF] focus-visible:border-[#4F9DDE] focus-visible:ring-[#4F9DDE]/20"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <HighlightButton
                  type="submit"
                  disabled={loading}
                  highlightColor="rgba(79, 157, 222, 0.45)"
                  borderColor="rgba(79, 157, 222, 0.85)"
                  className="w-full bg-[#0F4C81] hover:bg-[#0d4273] text-white font-semibold h-11 shadow-sm mt-1 disabled:opacity-50" style={{ fontFamily: "var(--font-heading), sans-serif" }}
                >
                  {loading ? "Creating account..." : "Create my CIVIX account"}
                </HighlightButton>

                <p className="text-center text-xs text-[#2C3E50]/60" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                  A one-time OTP will be sent to verify your email address.
                </p>
              </form>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
