import nodemailer from 'nodemailer';

class EmailService {
  private transporter;

  constructor() {
    // 1.Creating a "Transporter"
   // (A Transporter is like a "postman" that sends email)
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_SERVICE_HOST, // e.g., 'smtp.gmail.com'
      port: Number(process.env.EMAIL_SERVICE_PORT || 587),
      secure: false, // true for 465, false for other ports (like 587)
      auth: {
        user: process.env.EMAIL_USER, // Your email from .env
        pass: process.env.EMAIL_PASS, // Your app password from .env
      },
    });
  }

  // 2. Activation Email Sending Method
  public async sendActivationEmail(to: string, activationToken: string) {
    // Creating an activation link (a placeholder for now)
   // TODO: We'll replace this with the frontend URL later
    const activationLink = `http://localhost:5001/api/auth/activate/${activationToken}`;

    const mailOptions = {
      from: `"clothing shop" <${process.env.EMAIL_USER}>`, // sender
      to: to, // user ( email for user)
      subject: 'Welcome! Activate Your Account', // Email headline
      html: `
        <h1>Welcome to Our clothing shop Shop!</h1>
        <p>Thank you for registering. Please click the link below to activate your account:</p>
        <a href="${activationLink}" style="padding: 10px 15px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">
          Activate Account
        </a>
        <br>
        <p>If the button doesn't work, copy and paste this link into your browser:</p>
        <p>${activationLink}</p>
      `,
    };

    try {
      // 3. send the Email
      const info = await this.transporter.sendMail(mailOptions);
      console.log('Activation email sent: ' + info.response);
    } catch (error) {
      console.error('Error sending activation email:', error);
      // In production, this needs to be handled better.
    }
  }
  // --- 3. Password Reset Email அனுப்பும் Method ---
  public async sendPasswordResetEmail(to: string, resetToken: string) {
    const resetLink = `http://localhost:5173/reset-password/${resetToken}`;

    const mailOptions = {
      from: `"Clothing Shop" <${process.env.EMAIL_USER}>`, //sender
      to: to, // user
      subject: 'Password Reset Request', // Email 
      html: `
        <h1>Clothing shop Password Reset</h1>
        <p>You requested a password reset. Please click the link below to set a new password:</p>
        <a href="${resetLink}" style="padding: 10px 15px; background-color: #dc3545; color: white; text-decoration: none; border-radius: 5px;">
          Reset Password
        </a>
        <br>
        <p>This link is valid for **10 minutes** only.</p>
        <p>If you did not request this, please ignore this email.</p>
      `,
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      console.log('Password reset email sent: ' + info.response);
    } catch (error) {
      console.error('Error sending password reset email:', error);
      throw new Error('Failed to send password reset email');
    }
  }
}

// Singleton instance- Export 
export default new EmailService();