import mongoose from 'mongoose';
import { env } from './env.js';
import { seedInitialDatabase } from './seedDatabase.js';

export async function connectDatabase(): Promise<boolean> {
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.MONGODB_URI, {
      dbName: 'visarg_galaxy',
      serverSelectionTimeoutMS: 8000,
    });
    console.info('[Database] Connected to MongoDB (visarg_galaxy) successfully.');
    await seedInitialDatabase();
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.warn(`[Database] MongoDB connection deferred/unavailable: ${message}`);
    return false;
  }
}

export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}
