import "dotenv/config";
import prisma from "./src/utils/prisma.ts";
import { hashPassword } from "./src/utils/hash.ts";

async function createAdminUser() {
  const adminPassword = "admin@123";
  const adminEmail = "admin@gmail.com";
  
  try {
    // Check if user exists
    const existing = await prisma.user.findUnique({
      where: { email: adminEmail }
    });
    
    if (existing) {
      console.log("User already exists!");
      return;
    }
    
    const adminHashedPassword = await hashPassword(adminPassword);
    const admin = await prisma.user.create({
      data: {
        name: "Admin User",
        email: adminEmail,
        password: adminHashedPassword,
        role: "ADMIN",
      },
    });
    console.log("✓ Created Admin User:");
    console.log(`  Email: ${adminEmail}`);
    console.log(`  Password: ${adminPassword}`);
  } catch (e) {
    console.error("Error creating admin:", e);
  } finally {
    await prisma.$disconnect();
  }
}

createAdminUser();
