
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const mongoose = require("mongoose");

async function testConnection() {
  try {
    await mongoose.connect(process.env.ATLASDB_URL, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB Atlas connected successfully!");
  } catch (error) {
    console.error("Connection error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

testConnection();
