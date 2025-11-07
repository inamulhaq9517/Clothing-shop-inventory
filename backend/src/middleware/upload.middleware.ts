import multer from 'multer';
import path from 'path';
import { Request } from 'express';

// 1. Rules for where and how to store files
const storage = multer.diskStorage({
  // Storage location (Destination)
  destination: (req: Request, file: Express.Multer.File, cb: Function) => {
    // The 'uploads/' folder we created in the root directory
    cb(null, 'uploads/');
  },
  
  // File name (Filename) - Unique name
  filename: (req: Request, file: Express.Multer.File, cb: Function) => {
    // 1. Extract the extension from the original filename (e.g., .png, .jpg)
    const fileExt = path.extname(file.originalname);
    // 2. Extract the base of the original name (e.g., 'profile')
    const fileName = file.originalname
      .replace(fileExt, '')
      .toLowerCase()
      .split(' ')
      .join('-'); // Replace spaces with '-'

    // 3. Create a unique name: 'filename-timestamp.ext'
    const uniqueName = `${fileName}-${Date.now()}${fileExt}`;
    
    cb(null, uniqueName);
  },
});

// 2. File filter (File Filter) - Allow only images
const fileFilter = (req: Request, file: Express.Multer.File, cb: Function) => {
  // Allowed extensions
  const allowedTypes = /jpeg|jpg|png|gif/;
  
  // Check if the extension is valid
  const extMatch = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  
  // Check if the mimetype (e.g., 'image/png') is valid
  const mimeMatch = allowedTypes.test(file.mimetype);

  if (extMatch && mimeMatch) {
    // If it's an image, allow (accept)
    cb(null, true);
  } else {
    // If it's not an image, reject with an error
    cb(new Error('Error: Only image files (.jpeg, .jpg, .png) are allowed!'), false);
  }
};

// 3. Create the Multer middleware
const upload = multer({
  storage: storage,     // Storage rules
  fileFilter: fileFilter, // Filter rules
  limits: {
    fileSize: 1024 * 1024 * 5 // 5MB Limit
  }
});

export default upload;