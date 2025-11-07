import mongoose, { Schema, Document } from 'mongoose';

// 1. Interface of what an Inventory Item Document looks like
export interface IInventoryItem extends Document {
  itemName: string;
  price: number;
  stock: number;
  itemImage?: string; 
  // TODO: Let's track who created this object
  // user: mongoose.Types.ObjectId; 
}

// 2. Mongoose Schema (MongoDB)
const InventoryItemSchema: Schema = new Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      unique: true, // There should not be two items with the same name.
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'], // Price cannot be less than 0
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'], // stoke cannot be less than 0
    },
    itemImage: { 
      type: String,
      required: false, 
    }
    
  },
  {
    timestamps: true, // `createdAt` and `updatedAt` polla Automatically add timestamps
  }
);

// 3. Model-Export 
const InventoryItem = mongoose.model<IInventoryItem>(
  'InventoryItem',
  InventoryItemSchema
);

export default InventoryItem;