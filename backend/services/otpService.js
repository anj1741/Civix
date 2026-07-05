const supabase = require('../config/db');

/**
 * Generates a random 6-digit OTP code.
 */
const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Saves or updates (upserts) the OTP for a given email address.
 * OTP will expire after 5 minutes.
 */
const saveOtp = async (email, otp) => {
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

/**
 * Verifies that the provided OTP matches the stored one and has not expired.
 * Returns true if valid, throws error or returns false if invalid/expired.
 */
const verifyOtp = async (email, otp) => {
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

/**
 * Deletes the OTP record for a given email.
 */
const deleteOtp = async (email) => {
  const { error } = await supabase
    .from('otp_verification')
    .delete()
    .eq('email', email);

  if (error) {
    console.warn(`Warning: Failed to clean up OTP for ${email}:`, error.message);
  }
};

module.exports = {
  generateOtp,
  saveOtp,
  verifyOtp,
  deleteOtp,
};
