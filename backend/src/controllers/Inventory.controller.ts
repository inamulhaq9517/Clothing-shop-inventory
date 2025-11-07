import { Request, Response } from 'express';
import InventoryService from '../services/InventoryService';

class InventoryController {

  // --- 1. CREATE (Modified) ---
  public async create(req: Request, res: Response): Promise<Response> {
    try {
      // 1. Extract text data from req.body
      const { itemName, price, stock } = req.body;

      // 2. Prepare a new object to send to the Service
      const itemData: any = {
        itemName,
        price: parseFloat(price), // <-- Change: Convert String to Number
        stock: parseInt(stock, 10), // <-- Change: Convert String to Number
      };

      // 3. Check if a file exists
      if (req.file) {
        // If there is a backslash (\) on Windows, replace it with a forward slash (/)
        const imagePath = `/${req.file.path.replace(/\\/g, '/')}`;
        itemData.itemImage = imagePath; // Add the image path
      }

      // 4. Send the corrected (parsed) data to the Service
      const item = await InventoryService.createItem(itemData);
      return res.status(201).json(item);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ message: error.message });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // --- 2. READ (All) (No changes) ---
  public async getAll(req: Request, res: Response): Promise<Response> {
    try {
      const items = await InventoryService.getAllItems();
      return res.status(200).json(items);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({ message: error.message });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // --- 3. READ (One by ID) (No changes) ---
  public async getById(req: Request, res: Response): Promise<Response> {
    try {
      const itemId = req.params.id;
      const item = await InventoryService.getItemById(itemId);
      return res.status(200).json(item);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(404).json({ message: error.message });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // --- 4. UPDATE (Modified) ---
  public async update(req: Request, res: Response): Promise<Response> {
    try {
      const itemId = req.params.id;
      // 1. Extract text data from req.body
      const { itemName, price, stock } = req.body;
      
      const itemData: any = {}; // 2. Create an empty object

      // 3. Add to the object only if data exists
      if (itemName) itemData.itemName = itemName;
      if (price) itemData.price = parseFloat(price); // <-- Change: Convert String to Number
      if (stock) itemData.stock = parseInt(stock, 10); // <-- Change: Convert String to Number

      // 4. Check if a file exists
      if (req.file) {
        const imagePath = `/${req.file.path.replace(/\\/g, '/')}`;
        itemData.itemImage = imagePath;
      }

      // 5. Send the corrected (parsed) data to the Service
      const updatedItem = await InventoryService.updateItem(itemId, itemData);
      return res.status(200).json(updatedItem);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(404).json({ message: error.message }); // "Item not found"
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // --- 5. DELETE (No changes) ---
  public async delete(req: Request, res: Response): Promise<Response> {
    try {
      const itemId = req.params.id;
      await InventoryService.deleteItem(itemId);
      return res.status(204).send(); 
    } catch (error) {
      if (error instanceof Error) {
        return res.status(404).json({ message: error.message }); // "Item not found"
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new InventoryController();