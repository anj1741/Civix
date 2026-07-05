import { NextResponse } from 'next/server';
import { supabase } from '@/lib/server/supabase';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_development';

const verifyOtp = async (email: string, otp: string) => {
  const { data, error } = await supabase
    .from('otp_verification')
    .select('*')
    .eq('email', email)
    .single();

  if (error || !data) {
    throw new Error('Verification code not found or was never requested.');
  }

  if (data.otp !== otp) {
    throw new Error('Incorrect verification code. Please try again.');
  }

  const expiresAt = new Date(data.expires_at);
  if (expiresAt < new Date()) {
    throw new Error('Verification code has expired. Please request a new one.');
  }

  return true;
};

const deleteOtp = async (email: string) => {
  const { error } = await supabase
    .from('otp_verification')
    .delete()
    .eq('email', email);

  if (error) {
    console.warn(`Warning: Failed to clean up OTP for ${email}:`, error.message);
  }
};

export async function POST(request: Request) {
  try {
    const { email, otp, fullName, password } = await request.json();

    // 1. Input Validation
    if (!email || !otp || !fullName || !password) {
      return NextResponse.json({ error: 'Missing required verification details.' }, { status: 400 });
    }

    // 2. Verify the OTP
    await verifyOtp(email, otp);

    // 3. Verify user does not already exist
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
      await deleteOtp(email);
      return NextResponse.json({ error: 'An account with this email was already registered.' }, { status: 400 });
    }

    // 4. Hash password and insert user into Database
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const { data: insertData, error: insertError } = await supabase
      .from('users')
      .insert([
        {
          full_name: fullName,
          email: email,
          password_hash: passwordHash,
          is_verified: true,
        }
      ])
      .select();

    if (insertError || !insertData || insertData.length === 0) {
      console.error('Error inserting user:', insertError);
      return NextResponse.json({ error: 'Failed to register user. Email might be in use.' }, { status: 500 });
    }

    const newUser = insertData[0];

    // 5. Delete OTP verification entry
    await deleteOtp(email);

    // 6. Generate JWT access token
    const token = jwt.sign(
      {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.full_name,
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return NextResponse.json({
      message: 'Email verified and account registered successfully.',
      token,
      user: {
        id: newUser.id,
        fullName: newUser.full_name,
        email: newUser.email
      }
    }, { status: 201 });
  } catch (error: any) {
    console.error('OTP Verification Error:', error);
    return NextResponse.json({ error: error.message || 'Verification failed.' }, { status: 400 });
  }
}
