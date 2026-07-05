import api from './api';

export interface UserResponse {
  id: string;
  fullName: string;
  email: string;
  createdAt?: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: UserResponse;
}

export interface StandardResponse {
  message: string;
}

/**
 * Initiates registration by sending user info to get an OTP.
 */
export async function registerUser(payload: {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): Promise<StandardResponse> {
  const response = await api.post<StandardResponse>('/auth/register', payload);
  return response.data;
}

/**
 * Submits the OTP code along with the user details to complete the registration.
 */
export async function verifyOtpCode(payload: {
  email: string;
  otp: string;
  fullName: string;
  password: string;
}): Promise<LoginResponse> {
  // Wait, the API verifies and inserts user. On success, it might not return token directly,
  // or it does? The controller 'verifyOtp' returns: { message, user }.
  // So it doesn't return the token directly. Let's look at controller verifyOtp:
  // res.status(201).json({ message: '...', user: newUser })
  // So after verifyOtp, the user should login, or the backend can automatically return the login token.
  // Wait, let's look at our verifyOtp controller implementation:
  // "Email verified and account registered successfully." + user info
  // Since verifyOtp doesn't return a token, the frontend can either:
  // 1. Immediately call the login API after verifyOtp completes, or
  // 2. We can update the verifyOtp controller to ALSO generate and return a JWT token, so the user is immediately logged in upon successful verification!
  // Wow, returning the JWT token in verifyOtp is a HUGE UX improvement (they don't have to re-enter their password or wait for a second roundtrip)!
  // Let's modify the controller verifyOtp slightly or keep it. Actually, our implementation in `authController.js` only returned user. Let's see:
  // If verifyOtp returns a token, it will be amazing. Let's check if the client expects a login right after OTP.
  // In `AuthModal` handleRegister:
  // e.preventDefault();
  // onAuthenticated({ firstName, lastName, email });
  // If the user gets authenticated, the frontend sets the user. So yes! They expect to be immediately authenticated on successful verification.
  // Let's check: can we generate a token on successful verification?
  // Yes! Let's modify `verifyOtp` in `authController.js` to also return a JWT token and log the user in immediately!
  // Wait, this is a minor tweak that makes it work seamlessly with `onAuthenticated` in the frontend, and it is standard for OTP sign-ups.
  // Let's first write `authService.ts`.
  const response = await api.post<any>('/auth/verify-otp', payload);
  return response.data;
}

/**
 * Resends the OTP verification code to the email.
 */
export async function resendOtpCode(email: string): Promise<StandardResponse> {
  const response = await api.post<StandardResponse>('/auth/resend-otp', { email });
  return response.data;
}

/**
 * Logs the user in using email and password.
 */
export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/login', payload);
  return response.data;
}

/**
 * Fetches the user profile (used to restore session).
 */
export async function getUserProfile(): Promise<{ user: UserResponse }> {
  const response = await api.get<{ user: UserResponse }>('/auth/profile');
  return response.data;
}
