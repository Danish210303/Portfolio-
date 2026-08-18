import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/danish_portfolio";

  mongoose.connection.on("connected", () => {
    isConnected = true;
    console.log(`[db] MongoDB connected -> ${mongoose.connection.name}`);
  });

  mongoose.connection.on("error", (err) => {
    console.error("[db] MongoDB connection error:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    isConnected = false;
    console.warn("[db] MongoDB disconnected");
  });

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });
  } catch (err) {
    console.error(
      "[db] Failed to connect to MongoDB. Is a local `mongod` instance running?\n" +
        `      Tried: ${uri}\n      Reason: ${err.message}`
    );
    // Do not crash the whole API because of a DB outage — routes that need
    // the DB will surface a clean 503 via the error middleware instead.
  }
}

export function isDbConnected() {
  return isConnected;
}
