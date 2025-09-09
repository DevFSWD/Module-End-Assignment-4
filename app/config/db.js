const mongoose = require('mongoose');

async function connectDB() {
  try {
    //await mongoose.connect(mongodb://localhost:27017/Module-End-Assignment-4)
    await mongoose.connect(
      "mongodb+srv://devarajmanjulam1997_db_user:DevatEntri2025-1@module-end-assignment-4.eflpva0.mongodb.net/?retryWrites=true&w=majority&appName=Module-End-Assignment-4",
      {
        ssl: true,
        tlsAllowInvalidCertificates: false,
      }
    );
    console.log("✅ Database connection established successfully");
  } catch (err) {
    console.error("❌ Failed to connect to Database", err.message);
  }
}

module.exports = connectDB;