import { Request, Response } from 'express';
import UserService from '../services/UserService'; //  (Service) import 

class AuthController {

  // --- 1. Register Controller ---
  public async register(req: Request, res: Response): Promise<Response> {
    try {
      // 1.  (req.body)  send the u(UserService) 
      const user = await UserService.registerUser(req.body);

      // 2. The response from the  (user) is given to the customer.
      return res.status(201).json({
        message: 'Registration successful! Please check your email to activate your account.',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      // 3. If the users encounters an error (e.g., "User already exists"),
    // Notifies the customer of the error
      if (error instanceof Error) {
        return res.status(400).json({ message: error.message });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // --- 2. Login Controller ---
  public async login(req: Request, res: Response): Promise<Response> {
    try {
      // 1.  (email, password) request send the user
      const { user, token } = await UserService.loginUser(req.body);

      // 2. Is the response from users routine
      return res.status(200).json({
        message: 'Login successful!',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
        token: token, // <-- "Identity Card" (JWT) for the user
      });
    } catch (error) {
      // 3. Error handling (e.g., "Invalid credentials", "Account not activated")
      if (error instanceof Error) {
        return res.status(401).json({ message: error.message }); // 401 Unauthorized
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // --- 3. Activate Account Controller ---
  public async activateAccount(req: Request, res: Response): Promise<Response> {
    try {
      // 1. Gets activation token from URL (req.params.token)
      const token = req.params.token;

      // 2. Token to the (UserService) 
      const user = await UserService.activateUser(token);

      // 3. Responsible answer
      return res.status(200).json({
        message: 'Account activated successfully!',
        user: {
          id: user._id,
          email: user.email,
        },
      });
    } catch (error) {
      // 3. Error handling(e.g., "Invalid or expired token")
      if (error instanceof Error) {
        return res.status(400).json({ message: error.message });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
  // --- 4. Forgot Password Controller ---
  public async forgotPassword(req: Request, res: Response): Promise<Response> {
    try {
      const { email } = req.body;
      
      // 1. Sends the order (email) to the kitchen (UserService)
      await UserService.forgotPassword(email);

      // 2. For security, even if an error occurs, we send only the message "email sent"
      return res.status(200).json({
        message: 'If an account with that email exists, a password reset link has been sent.',
      });
    } catch (error) {
      // Even if an error occurs in the service, do not show it to the user.
      // This prevents "user enumeration" attacks.
      console.error('Forgot Password Error:', error);
      return res.status(200).json({
        message: 'If an account with that email exists, a password reset link has been sent.',
      });
    }
  }

  // --- 5. Reset Password Controller ---
  public async resetPassword(req: Request, res: Response): Promise<Response> {
    try {
      const { token } = req.params; // Gets the token from the URL
      const { password } = req.body; // Gets the new password from the body

      if (!password) {
        return res.status(400).json({ message: 'Password is required' });
      }
      
      // 1. Sends the token and new password to the Service
      await UserService.resetPassword(token, password);

      // 2. Sends a successful response
      return res.status(200).json({
        message: 'Password reset successfully! You can now login with your new password.',
      });
    } catch (error) {
      // 3. Handles the error (e.g., "Invalid or expired token")
      if (error instanceof Error) {
        return res.status(400).json({ message: error.message });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}

// Singleton instance- Export 
export default new AuthController();