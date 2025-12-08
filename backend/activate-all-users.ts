import "dotenv/config";
import prisma from "./src/utils/prisma.ts";

async function activateAllUsers() {
  try {
    const result = await prisma.user.updateMany({
      data: {
        status: "ACTIVE"
      }
    });

    console.log(`✓ Activated ${result.count} user(s)`);
    
    // Show all users
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, status: true },
      orderBy: { role: 'asc' }
    });
    
    console.log("\nAll users:");
    users.forEach(user => {
      console.log(`  - ${user.email} (${user.name}) - ${user.role} - Status: ${user.status}`);
    });
  } catch (error) {
    console.error("Error activating users:", error);
  } finally {
    await prisma.$disconnect();
  }
}

activateAllUsers();
