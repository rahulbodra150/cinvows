import "dotenv/config";
import mongoose from "mongoose";
import SiteConfig from "../src/models/SiteConfig.js";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/cinevows";

const configs = [
  { key: "contact_phone", value: "+91 98765 43210" },
  { key: "contact_email", value: "hello@cinevows.com" },
  { key: "contact_location", value: "Mumbai, Maharashtra, India" },
  { key: "contact_instagram", value: "@cinevows_photography" },
  { key: "contact_whatsapp", value: "918709466437" },
];

async function seedConfigs() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    for (const config of configs) {
      await SiteConfig.findOneAndUpdate(
        { key: config.key },
        { $setOnInsert: { value: config.value } },
        { upsert: true }
      );
    }
    console.log("Seeded contact configs successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
}

seedConfigs();
