import dotenv from "dotenv";
import app from "./app.js";
import Database from "./config/database.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const database = Database.getInstance();

async function startServer() {
    try {
        await database.connect(process.env.MONGODB_URI!);

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

startServer();