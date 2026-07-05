const transporter = require('../config/email');

const sendOtpEmail = async (email, otp) => {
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

module.exports = {
  sendOtpEmail,
};
