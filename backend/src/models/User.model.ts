import mongoose, { Schema, Document } from 'mongoose';

// 1. Interface for what a User Document would look like (for TypeScript)
export interface IUser extends Document {
  name: string;
  email: string;
  password: {
    hash: string;
    isHashed: boolean; // To monitor whether the password has been hashed
  };
  isActivated: boolean; //Has the user verified their email?
  profilePicture?: string;
}

// 2. Mongoose Schema (MongoDB)
const UserSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'], // Name important
      trim: true, // Removing unnecessary spaces
    },
    email: {
      type: String,
      required: [true, 'Email is required'], // Email important
      unique: true, // Each email should be unique
      lowercase: true, //Automatically convert email to lowercase
      trim: true,
    },
    password: {
      hash: {
        type: String,
        required: [true, 'Password hash is required'],
      },
      isHashed: {
        type: Boolean,
        default: false, // will be false initially
      },
    },
    isActivated: {
      type: Boolean,
      default: false, // When registering as a new user, it will be false.
    },
    profilePicture: { 
      type: String,
      required: false, // Profile picture is optional
      default: null, // Start with no picture
    },
  },
  {
    timestamps: true, // Automatically add `createdAt` and `updatedAt` polla timestamps
  }
);

// 3. Model-Export 
const User = mongoose.model<IUser>('User', UserSchema);

export default User;