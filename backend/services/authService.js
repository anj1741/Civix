const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const supabase = require('../config/db');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_development';

/**
 * Finds a user by their email address.
 */
const findUserByEmail = async (email) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .maybeSingle(); // Returns null instead of error if not found

  if (error) {
    console.error('Error fetching user by email:', error);
    throw new Error('Database query failed.');
  }

  return data;
};

/**
 * Creates and registers a new user in the database (called after OTP verification).
 */
const createUser = async (fullName, email, password) => {
  // Hash the password
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  const { data, error } = await supabase
    .from('users')
    .insert([
      {
        full_name: fullName,
        email: email,
        password_hash: passwordHash,
        is_verified: true, // Mark verified directly on creation because OTP has succeeded
      }
    ])
    .select();

  if (error) {
    console.error('Error inserting user:', error);
    throw new Error('Failed to register user. Email might be in use.');
  }

  return data[0];
};

/**
 * Validates a user's login request and generates a JWT.
 */
const loginUser = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error('Invalid email or password.');
  }

  if (!user.is_verified) {
    throw new Error('Your account is not verified. Please register again to verify your email.');
  }

  // Compare passwords
  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) {
    throw new Error('Invalid email or password.');
  }

  // Create JWT access token
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  return {
    token,
    user: {
      id: user.id,
      fullName: user.full_name,
      email: user.email,
      createdAt: user.created_at,
    }
  };
};

module.exports = {
  findUserByEmail,
  createUser,
  loginUser,
};
