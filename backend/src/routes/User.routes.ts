import { Router } from 'express';
import UserController from '../controllers/User.controller';
import authMiddleware from '../middleware/auth.middleware';
import upload from '../middleware/upload.middleware'; // <-- 1. Import 'upload'

const router = Router();

// All routes here are protected by authMiddleware
router.use(authMiddleware);

// GET /api/users/profile
router.get('/profile', UserController.getMyProfile);

// PUT /api/users/profile
router.put(
  '/profile',
  upload.single('profilePicture'), // <-- 2. Add this middleware
  UserController.updateMyProfile
);

export default router;