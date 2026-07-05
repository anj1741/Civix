import { NextResponse } from 'next/server';
import { supabase } from '@/lib/server/supabase';
import { transporter } from '@/lib/server/email';

const isValidEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const saveOtp = async (email: string, otp: string) => {
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes expiration
  const { data, error } = await supabase
    .from('otp_verification')
    .upsert(
      {
        email,
        otp,
        expires_at: expiresAt.toISOString(),
        created_at: new Date().toISOString(),
      },
      { onConflict: 'email' }
    )
    .select();

  if (error) {
    console.error('Database error in saveOtp:', error);
    throw new Error('Database error. Failed to store verification code.');
  }
  return data[0];
};

const sendOtpEmail = async (email: string, otp: string) => {
  const mailOptions = {
    from: `"CIVIX Portal" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'CIVIX Secure Access - OTP Verification Code',
    html: `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e1e7ef; border-radius: 8px; background-color: #ffffff;">
        <div style="background-color: #0F4C81; padding: 15px; text-align: center; border-radius: 6px 6px 0 0;">
          <h2 style="color: #ffffff; margin: 0; font-size: 20px; letter-spacing: 0.5px;">CIVIX Portal</h2>
          <p style="color: #ffffff; opacity: 0.8; margin: 5px 0 0 0; font-size: 12px;">Government of India · Secure Citizen Access</p>
        </div>
        
        <div style="padding: 25px 20px;">
          <p style="font-size: 15px; color: #2c3e50; line-height: 1.6; margin-top: 0;">Dear Citizen,</p>
          
          <p style="font-size: 15px; color: #2c3e50; line-height: 1.6;">Thank you for registering with the CIVIX Portal. To verify your email address and activate your account, please enter the following One-Time Password (OTP):</p>
          
          <div style="margin: 30px 0; text-align: center;">
            <span style="display: inline-block; font-size: 32px; font-weight: bold; color: #0F4C81; letter-spacing: 6px; padding: 10px 25px; background-color: #f5f7fa; border: 1px dashed #4f9dde; border-radius: 6px; font-family: monospace;">
              ${otp}
            </span>
          </div>
          
          <p style="font-size: 13px; color: #ef4444; font-weight: 500;">Please note: This code is valid for 5 minutes only. Do not share this OTP with anyone.</p>
          
          <hr style="border: 0; border-top: 1px solid #e1e7ef; margin: 25px 0;" />
          
          <p style="font-size: 13px; color: #2c3e50; opacity: 0.7; line-height: 1.5; margin-bottom: 0;">
            If you did not initiate this request, you can safely ignore this email. Someone may have entered your email address by mistake.
          </p>
        </div>
        
        <div style="background-color: #f5f7fa; padding: 15px; text-align: center; border-radius: 0 0 8px 8px; border-top: 1px solid #e1e7ef; font-size: 11px; color: #2c3e50; opacity: 0.6;">
          © ${new Date().getFullYear()} CIVIX Initiative. Government of India. All rights reserved.
        </div>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Verification OTP email sent to ${email}. Message ID: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`Failed to send OTP email to ${email}:`, error);
    throw new Error('Could not send verification email. Please check configuration.');
  }
};

export async function POST(request: Request) {
  try {
    const { fullName, email, password, confirmPassword } = await request.json();

    // 1. Input Validation
    if (!fullName || !email || !password || !confirmPassword) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address format.' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters long.' }, { status: 400 });
    }

    if (password !== confirmPassword) {
      return NextResponse.json({ error: 'Passwords do not match.' }, { status: 400 });
    }

    // 2. Check if email already exists and is verified
    const { data: existingUser, error: findError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (findError) {
      console.error('Error fetching user by email:', findError);
      return NextResponse.json({ error: 'Database query failed.' }, { status: 500 });
    }

    if (existingUser && existingUser.is_verified) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 400 });
    }

    // 3. Generate secure 6-digit OTP
    const otp = generateOtp();

    // 4. Save/update OTP in database
    await saveOtp(email, otp);

    // 5. Send OTP to user's email
    await sendOtpEmail(email, otp);

    return NextResponse.json({
      message: 'A verification OTP has been sent to your email. Please verify within 5 minutes.'
    });
  } catch (error: any) {
    console.error('Registration Error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error during registration.' }, { status: 500 });
  }
}
