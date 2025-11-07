import { Router } from 'express';
import AuthController from '../controllers/Auth.controller'; // We import our Controller.

// We create a new Router instance from Express.
const router = Router();

// --- Authentication Routes  ---

// 1. Register Route
// Requests: POST /api/auth/register
router.post('/register', AuthController.register);

// 2. Login Route
// Requests: POST /api/auth/login
router.post('/login', AuthController.login);

// 3. Activate Account Route
// Requests: GET /api/auth/activate/some-long-token-here
router.get('/activate/:token', AuthController.activateAccount);

// 4. Forgot Password Route
// request: POST /api/auth/forgot-password
// (Body: { "email": "user@example.com" })
router.post('/forgot-password', AuthController.forgotPassword);

// 5. Reset Password Route
// request: POST /api/auth/reset-password/some-long-token-here
// (Body: { "password": "newPassword123" })
router.post('/reset-password/:token', AuthController.resetPassword);

//  router-export 
export default router;