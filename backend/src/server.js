import "dotenv/config";
import { connectDB } from "./config/db.js";
import { createApp } from "./app.js";

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

async function start() {
  if (!MONGODB_URI) {
    console.error("Missing MONGODB_URI in .env");
    process.exit(1);
  }
  try {
    await connectDB(MONGODB_URI);
    console.log("MongoDB connected");

    const { PageContent } = await import("./models/PageContent.js");
    const { sampleContent } = await import("./seed/seedData.js");
    const count = await PageContent.countDocuments();
    if (count === 0) {
      await PageContent.create(sampleContent);
      console.log("Auto-seeded database with Kartik's resume content.");
    }

    const app = createApp();
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
}

start();

