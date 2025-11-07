import InventoryItem, { IInventoryItem } from '../models/InventoryItem.model';

class InventoryService {

  /**
   * CREATE: Creates a new object.
   */
  public async createItem(itemData: any): Promise<IInventoryItem> {
    const { itemName, price, stock,itemImage } = itemData;

    // 1.Checks if the object already exists (based on name)
    const itemExists = await InventoryItem.findOne({ itemName });
    if (itemExists) {
      throw new Error('Inventory item with this name already exists');
    }

    // 2. Create the new product
    const newItem = new InventoryItem({
      itemName,
      price,
      stock,
      itemImage: itemImage || undefined
    });

    // 3. save the dataa base
    await newItem.save();
    return newItem;
  }

  /**
   * READ (All)
   */
  public async getAllItems(): Promise<IInventoryItem[]> {
    // Retrieve all from DB and sort latest first
    const items = await InventoryItem.find().sort({ createdAt: -1 });
    return items;
  }

  /**
   * READ (One): Retrieves an object by ID
*/
  public async getItemById(itemId: string): Promise<IInventoryItem> {
    const item = await InventoryItem.findById(itemId);
    if (!item) {
      throw new Error('Item not found');
    }
    return item;
  }

  /**
   * UPDATE: Updates an object.
   */
  public async updateItem(itemId: string, itemData: any): Promise<IInventoryItem> {
    // 1. Searching for an item by ID
    const item = await this.getItemById(itemId); // (We use the method above)

    // 2. Adapting new information
    item.itemName = itemData.itemName || item.itemName;
    item.price = itemData.price || item.price;
    item.stock = itemData.stock || item.stock;
    if (itemData.itemImage) {
      // TODO: Pazhaiya padathai (old image) 'uploads' folder-lirunthu azhippathu நல்லது (future improvement)
      item.itemImage = itemData.itemImage;
    }

    // 3. save the DB
    await item.save();
    return item;
  }

  /**
   * DELETE: Deletes an object.
   */
  public async deleteItem(itemId: string): Promise<void> {
    // 1. Searching for an item by ID
    const item = await this.getItemById(itemId);

    // 2. Deleting the object from the database
    await item.deleteOne(); // Mongoose 7+
    // (old Mongoose-: await item.remove();)
  }
}

// Singleton instance-Export 
export default new InventoryService();