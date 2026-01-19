import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/usermodel.js";

const defaultUsers = [
  {
    name: "Demo Citizen",
    email: "citizen@demo.com",
    password: "citizen123",
    phonenumber: "9876543210",
    role: "Citizen"
  },
  {
    name: "Demo Police Officer",
    email: "police@demo.com",
    password: "police123",
    phonenumber: "9876543211",
    role: "Police",
    BadgeId: "POL-001",
    Department: "Cyber Crime Division"
  },
  {
    name: "Demo Higher Official",
    email: "official@demo.com",
    password: "official123",
    phonenumber: "9876543212",
    role: "Official",
    BadgeId: "OFF-001",
    Department: "Cyber Security Department"
  }
];

async function seedDefaultUsers() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    console.log("\n🌱 Seeding default users...");

    for (const userData of defaultUsers) {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email });

      if (existingUser) {
        console.log(`⏭️  User ${userData.email} already exists, skipping...`);
        continue;
      }

      // Hash the password
      const hashedPassword = await bcrypt.hash(userData.password, 10);

      // Create user with hashed password
      const userToCreate = {
        ...userData,
        password: hashedPassword
      };

      await User.create(userToCreate);
      console.log(`✅ Created ${userData.role} user: ${userData.email}`);
    }

    console.log("\n🎉 Default users seeded successfully!");
    console.log("\n📋 Default Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("👤 CITIZEN:");
    console.log("   Email: citizen@demo.com");
    console.log("   Password: citizen123");
    console.log("\n👮 POLICE:");
    console.log("   Email: police@demo.com");
    console.log("   Password: police123");
    console.log("\n👔 HIGHER OFFICIAL:");
    console.log("   Email: official@demo.com");
    console.log("   Password: official123");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  } catch (error) {
    console.error("❌ Error seeding users:", error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 MongoDB connection closed");
    process.exit(0);
  }
}

seedDefaultUsers();
