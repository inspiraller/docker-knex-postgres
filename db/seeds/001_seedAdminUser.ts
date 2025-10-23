import Knex from "knex";
import bcrypt from "bcryptjs";
import knexfile from "../knexfile.js";

// Environment variables are injected by Docker Compose
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

const saltRounds = 10;

interface UserSeed {
  username: string;
  email: string;
  confirmed: boolean;
  blocked: boolean;
  password: string;
}

interface UserRow extends UserSeed {
  id: number;
}

export async function seed() {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Missing ADMIN_EMAIL or ADMIN_PASSWORD in .env");
  }

  const db = Knex(knexfile.development);
  try {
    console.log("🔹 Seeding admin user...");

    // Hash password
    const hashedPassword = bcrypt.hashSync(ADMIN_PASSWORD, saltRounds);

    // Insert admin user
    const [adminUser] = await db<UserRow>("users")
      .insert({
        username: "admin",
        email: ADMIN_EMAIL,
        password: hashedPassword,
        confirmed: true,
        blocked: false,
      })
      .returning("*");

    if (!adminUser) {
      throw new Error("Failed to insert admin user");
    }

    // Assign Administrator role
    const adminRole = await db("strapi_roles").where({ type: "admin" }).first();

    if (!adminRole) {
      throw new Error("Administrator role not found. Make sure roles are seeded first.");
    }

    await db("users_roles").insert({
      user_id: adminUser.id,
      role_id: adminRole.id,
    });

    console.log("✅ Admin user seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding admin user:", err);
    throw err;
  } finally {
    await db.destroy();
  }
}


// Check if this module is being run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seed()
    .then(() => {
      console.log('✅ Seed completed');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ Seed failed:', err);
      process.exit(1);
    });
}