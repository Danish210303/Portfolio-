import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Project from "../models/Project.js";
import projectsData from "./projectsData.js";

dotenv.config();

async function run() {
  await connectDB();

  // --- seed admin user ---
  const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || "Admin";

  if (!email || !password) {
    console.warn("[seed] ADMIN_EMAIL / ADMIN_PASSWORD not set in .env — skipping admin user seed.");
  } else {
    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`[seed] Admin user already exists (${email}) — skipping.`);
    } else {
      await User.create({ name, email, password });
      console.log(`[seed] Created admin user: ${email}`);
    }
  }

  // --- seed projects (upsert by slug so re-running is safe) ---
  for (const project of projectsData) {
    await Project.findOneAndUpdate({ slug: project.slug }, project, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`[seed] Upserted ${projectsData.length} projects.`);

  await mongoose.connection.close();
  console.log("[seed] Done.");
  process.exit(0);
}

run().catch((err) => {
  console.error("[seed] Failed:", err);
  process.exit(1);
});
