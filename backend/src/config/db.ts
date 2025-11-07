import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // .env Trying to read MONGO_URI from file
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      console.error('Error: MONGO_URI is not defined in .env file');
      process.exit(1); // Stop for application
    }

    // connect to database
    const conn = await mongoose.connect(mongoUri);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error connecting to MongoDB: ${error.message}`);
    } else {
      console.error('An unknown error occurred while connecting to MongoDB');
    }
    process.exit(1); // Stops the application if an error occurs

  }
};

export default connectDB;