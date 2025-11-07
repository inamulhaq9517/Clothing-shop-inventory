import User, { IUser } from '../models/User.model'; // Import our User Model
import bcrypt from 'bcryptjs'; // Import to hash passwords
import jwt from 'jsonwebtoken'; // Import to create JWTs
import EmailService from './EmailService';


class UserService {

  // --- 1. Register User Method ---
  public async registerUser(userData: any): Promise<IUser> {
    const { name, email, password } = userData;

    // 1. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      throw new Error('User already exists with this email');
    }

    // 2. Password Hashing (Very important)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Creating a new user instance
    const user = new User({
      name,
      email,
      password: {
        hash: hashedPassword,
        isHashed: true,
      },
      isActivated: false, // We will deal with Activation later
    });

    // 4. Saving the user to the database
    await user.save();

    // --- 5. Sending Activation Email (New Section) ---
    try {
      // Creating the Activation Token (valid for 15 minutes)
      const activationToken = jwt.sign(
        { id: user._id }, // We store the user's ID in the Token
        process.env.JWT_ACTIVATION_SECRET!, // We use the activation secret from .env
        { expiresIn: '15m' }
      );

      // Calling EmailService
      await EmailService.sendActivationEmail(user.email, activationToken);

    } catch (emailError) {
      console.error('Failed to send activation email:', emailError);
      // If there is an error sending the email, we can notify the user,
      // but for now we just log it to the console.
    }
    return user;
  }


  // --- 2. Login User Method ---
  public async loginUser(userData: any): Promise<{ user: IUser; token: string }> {
    const { email, password } = userData;

    // 1. Finding the user
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Invalid credentials (email)'); // "Email or password"
    }

    // 2. Comparing the password (Hashing Analogy)
    // Compares the password provided by the user (e.g., "password123")
    // with the hash stored in the database ("$2a$10$f...")
    const isMatch = await bcrypt.compare(password, user.password.hash);
    if (!isMatch) {
      throw new Error('Invalid credentials (password)'); // "Email or password"
    }

    // 3. Check if the user has activated
    if (!user.isActivated) {
      throw new Error('Account not activated. Please check your email.');
    }

    // 4. Create a Login Token (JWT)
// This token is the "identity card" that the user is logged in to
    const token = jwt.sign(
      { id: user._id }, // Payload: User ID
      process.env.JWT_SECRET as jwt.Secret, // cast secret so the correct overload is selected
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' } as jwt.SignOptions // ensure options type matches
    );

    return { user, token };
  }

  // --- 3. Activate User Method ---
  public async activateUser(token: string): Promise<IUser> {
    try {
      // 1. Verify the Token
      const decoded: any = jwt.verify(
        token,
        process.env.JWT_ACTIVATION_SECRET!
      );

      const userId = decoded.id;

      // 2. Finding the user
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // 3. Check if it is already activated
      if (user.isActivated) {
        throw new Error('Account already activated');
      }

      // 4. Activate the user
      user.isActivated = true;
      await user.save();

      return user;

    } catch (error) {
      // If the token is expired or invalid, jwt.verify will throw an error
      console.error('Activation error:', error);
      throw new Error('Invalid or expired activation token');
    }
  }

// --- 4. Get User Profile ---
  public async getProfile(userId: string): Promise<IUser> {
    // Find the user by ID and return it excluding the password
    const user = await User.findById(userId).select('-password');
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  // --- 5. Update User Profile (Update this) ---
  public async updateProfile(userId: string, updateData: any): Promise<IUser> {
    // 1. Get name and profilePicture from the data object
    const { name, profilePicture } = updateData; 

    const user = await this.getProfile(userId);

    // 2. Update name if provided
    user.name = name || user.name;
    
    // 3. Update profilePicture if provided
    if (profilePicture) {
      // TODO: Delete old picture from 'uploads/' folder
      user.profilePicture = profilePicture;
    }

    await user.save();
    return user;
  }
  // --- 6. Forgot Password (Request Token) ---
  public async forgotPassword(email: string): Promise<void> {
    // 1. Find the user
    const user = await User.findOne({ email });
    if (!user) {
      // Note: Even if the user does not exist, showing the message "email sent" is safer.
      // This prevents "user enumeration" attacks.
      // However, for now we can show the error.
      throw new Error('User with this email does not exist');
    }

    // 2. Generate the Password Reset Token (only 10 minutes)
    // We use the *new* JWT_RESET_SECRET created in .env
    const resetToken = jwt.sign(
      { id: user._id },
      process.env.JWT_RESET_SECRET!,
      { expiresIn: '10m' } // Only 10 minutes
    );

    // 3. Call the EmailService
    try {
      await EmailService.sendPasswordResetEmail(user.email, resetToken);
    } catch (error) {
      console.error(error);
      throw new Error('Error sending email');
    }
  }

  // --- 7. Reset Password (Set New Password) ---
  public async resetPassword(token: string, newPassword: string): Promise<void> {
    try {
      // 1. Verify the token
      // This verifies using JWT_RESET_SECRET
      const decoded: any = jwt.verify(
        token,
        process.env.JWT_RESET_SECRET!
      );
      
      const userId = decoded.id;

      // 2. Find the user
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // 3. Hash the new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      // 4. Save the new password in the database
      user.password.hash = hashedPassword;
      user.password.isHashed = true; // Ensure this
      await user.save();
      
    } catch (error) {
      // If the token has expired or is invalid
      console.error('Password reset error:', error);
      throw new Error('Invalid or expired password reset token');
    }
  }

}

export default new UserService();