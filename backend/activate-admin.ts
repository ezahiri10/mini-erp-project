import "dotenv/config";
import prisma from "./src/utils/prisma.ts";

async function activateAdmins() {
  try {
    const result = await prisma.user.updateMany({
      where: {
        role: "ADMIN"
      },
      data: {
        status: "ACTIVE"
      }
    });

    console.log(`✓ Activated ${result.count} admin user(s)`);
    
    // Show all admin users
    const admins = await prisma.user.findMany({
      where: { role: "ADMIN" },
      select: { id: true, name: true, email: true, status: true }
    });
    
    console.log("\nAdmin users:");
    admins.forEach(admin => {
      console.log(`  - ${admin.email} (${admin.name}) - Status: ${admin.status}`);
    });
  } catch (error) {
    console.error("Error activating admins:", error);
  } finally {
    await prisma.$disconnect();
  }
}

activateAdmins();
