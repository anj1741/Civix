import { NextResponse } from 'next/server';
import { supabase } from '@/lib/server/supabase';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_development';

interface DecodedUser {
  id: string;
  email: string;
  fullName: string;
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Access denied. No token provided.' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    let decoded: DecodedUser;

    try {
      decoded = jwt.verify(token, JWT_SECRET) as DecodedUser;
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        return NextResponse.json({ error: 'Token expired. Please log in again.' }, { status: 401 });
      }
      return NextResponse.json({ error: 'Invalid token. Authorization failed.' }, { status: 403 });
    }

    // Retrieve user from Supabase using decoded.email
    const { data: user, error: findError } = await supabase
      .from('users')
      .select('*')
      .eq('email', decoded.email)
      .maybeSingle();

    if (findError || !user) {
      return NextResponse.json({ error: 'User profile not found.' }, { status: 404 });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        createdAt: user.created_at
      }
    });
  } catch (error: any) {
    console.error('Get Profile Error:', error);
    return NextResponse.json({ error: 'Failed to retrieve profile info.' }, { status: 500 });
  }
}
