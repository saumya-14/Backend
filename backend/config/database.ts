import mongoose from "mongoose";

class Database {
    private static instance: Database;

    private constructor() {}

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }

        return Database.instance;
    }

    public async connect(uri: string): Promise<void> {
        if (mongoose.connection.readyState === 1) {
            console.log("Using existing MongoDB connection.");
            return;
        }

        await mongoose.connect(uri);

        console.log("MongoDB connected successfully.");
    }
}

export default Database;