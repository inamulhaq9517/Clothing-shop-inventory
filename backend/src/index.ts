import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import path from 'path'; 
import connectDB from './config/db';
import authRoutes from './routes/Auth.routes';
import inventoryRoutes from './routes/Inventory.routes'; // <-- 1. Importing Inventory routes
import userRoutes from './routes/User.routes'; // <-- 1. Importing user routes

// Loading variables from .env file

// connect to D
connectDB();

const app = express();

// --- Middlewares ---

// 2. Add the CORS Middleware here
// This can be before or after 'express.json()', but it must be before the 'routes'.
app.use(cors({
  origin: 'http://localhost:5173' // <-- 3. Allow only our frontend URL
}));


app.use(express.json()); 
// --- 2. Static Folder Middleware ---
// Map the '/uploads' URL to the './uploads' folder
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));


const PORT = process.env.PORT || 5000;

// --- Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes); // <-- 2. Attach the Inventory routes
app.use('/api/users', userRoutes); // <-- 2. Attach the User routes


// Starts the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});