import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ status: 'OK', message: 'CIVIX backend is running normally.' });
}
