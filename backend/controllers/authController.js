const authService = require('../services/authService');
const otpService = require('../services/otpService');
const emailService = require('../services/emailService');

// Helper to validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Handle user registration request (initiates OTP sending).
 */
const register = async (req, res) => {
  const { fullName, email, password, confirmPassword } = req.body;

  try {
    // 1. Input Validation
    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email address format.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }

    // 2. Check if email already exists and is verified
    const existingUser = await authService.findUserByEmail(email);
    if (existingUser && existingUser.is_verified) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    // 3. Generate secure 6-digit OTP
    const otp = otpService.generateOtp();

    // 4. Save/update OTP in database (sets 5 minutes expiry)
    await otpService.saveOtp(email, otp);

    // 5. Send OTP to user's email
    await emailService.sendOtpEmail(email, otp);

    return res.status(200).json({
      message: 'A verification OTP has been sent to your email. Please verify within 5 minutes.'
    });
  } catch (error) {
    console.error('Registration Error:', error);
    return res.status(500).json({ error: error.message || 'Internal server error during registration.' });
  }
};

/**
 * Handle OTP verification and actual user creation.
 */
const verifyOtp = async (req, res) => {
  const { email, otp, fullName, password } = req.body;

  try {
    // 1. Input Validation
    if (!email || !otp || !fullName || !password) {
      return res.status(400).json({ error: 'Missing required verification details.' });
    }

    // 2. Verify the OTP
    await otpService.verifyOtp(email, otp);

    // 3. Verify user does not already exist (double-check prevention)
    const existingUser = await authService.findUserByEmail(email);
    if (existingUser && existingUser.is_verified) {
      // Cleanup OTP anyway
      await otpService.deleteOtp(email);
      return res.status(400).json({ error: 'An account with this email was already registered.' });
    }

    // 4. Hash password and insert user into Database
    const newUser = await authService.createUser(fullName, email, password);

    // 5. Delete OTP verification entry (cleanup)
    await otpService.deleteOtp(email);

    // Generate JWT access token for automatic login
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.full_name,
      },
      process.env.JWT_SECRET || 'fallback_secret_for_development',
      { expiresIn: '24h' }
    );

    return res.status(201).json({
      message: 'Email verified and account registered successfully.',
      token,
      user: {
        id: newUser.id,
        fullName: newUser.full_name,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error('OTP Verification Error:', error);
    return res.status(400).json({ error: error.message || 'Verification failed.' });
  }
};

/**
 * Handle resending verification OTP.
 */
const resendOtp = async (req, res) => {
  const { email } = req.body;

  try {
    // 1. Validate email
    if (!email) {
      return res.status(400).json({ error: 'Email address is required.' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email address format.' });
    }

    // 2. Check if user is already verified
    const existingUser = await authService.findUserByEmail(email);
    if (existingUser && existingUser.is_verified) {
      return res.status(400).json({ error: 'This email is already registered and verified. Please login.' });
    }

    // 3. Generate a new OTP
    const newOtp = otpService.generateOtp();

    // 4. Update the OTP in database (invalidates previous OTP and resets 5m timer)
    await otpService.saveOtp(email, newOtp);

    // 5. Send new OTP to user's email
    await emailService.sendOtpEmail(email, newOtp);

    return res.status(200).json({
      message: 'A new verification OTP has been sent to your email.'
    });
  } catch (error) {
    console.error('Resend OTP Error:', error);
    return res.status(500).json({ error: error.message || 'Failed to resend verification code.' });
  }
};

/**
 * Handle login request.
 */
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Validate inputs
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // 2. Authenticate user & generate token
    const result = await authService.loginUser(email, password);

    return res.status(200).json({
      message: 'Login successful.',
      token: result.token,
      user: result.user
    });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(401).json({ error: error.message || 'Authentication failed.' });
  }
};

/**
 * Fetch the profile of the current logged-in user (Protected route test).
 */
const getProfile = async (req, res) => {
  try {
    const user = await authService.findUserByEmail(req.user.email);
    
    if (!user) {
      return res.status(404).json({ error: 'User profile not found.' });
    }

    return res.status(200).json({
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        createdAt: user.created_at
      }
    });
  } catch (error) {
    console.error('Get Profile Error:', error);
    return res.status(500).json({ error: 'Failed to retrieve profile info.' });
  }
};

module.exports = {
  register,
  verifyOtp,
  resendOtp,
  login,
  getProfile,
};
