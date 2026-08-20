import "dotenv/config";
import { connectDB } from "../config/db.js";
import { PageContent } from "../models/PageContent.js";
import { sampleContent } from "./seedData.js";

async function run() {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      console.error("MONGODB_URI is required in .env");
      process.exit(1);
    }

    await connectDB(uri);
    console.log("Connected to MongoDB");

    await PageContent.deleteMany({});
    await PageContent.create(sampleContent);

    console.log("Seeded page content successfully");
    process.exit(0);
  } catch (err) {
    console.error("Seed failed", err);
    process.exit(1);
  }
}

run();

