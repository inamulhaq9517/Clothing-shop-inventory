import { Router } from 'express';
import InventoryController from '../controllers/Inventory.controller';
import authMiddleware from '../middleware/auth.middleware';
import upload from '../middleware/upload.middleware'; // <-- 1. Import 'upload'

const router = Router();

// All routes here are protected by authMiddleware
router.use(authMiddleware);

// 2. CREATE: POST /api/inventory
//    'upload.single('itemImage')' will run *before* InventoryController.create
router.post(
  '/', 
  upload.single('itemImage'), // <-- 2. Add this middleware
  InventoryController.create
);

// READ (All): GET /api/inventory
router.get('/', InventoryController.getAll);

// READ (One): GET /api/inventory/:id
router.get('/:id', InventoryController.getById);

// 3. UPDATE: PUT /api/inventory/:id
router.put(
  '/:id', 
  upload.single('itemImage'), // <-- 3. Add this middleware
  InventoryController.update
);

// DELETE: DELETE /api/inventory/:id
router.delete('/:id', InventoryController.delete);

export default router;