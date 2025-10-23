import { Knex } from "knex";
import bcrypt from "bcryptjs";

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

export async function seed(knex: Knex): Promise<void> {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Missing ADMIN_EMAIL or ADMIN_PASSWORD in .env");
  }

  console.log("🔹 Seeding admin user...");

  // Hash password
  const hashedPassword = bcrypt.hashSync(ADMIN_PASSWORD, saltRounds);

  // Insert admin user
  const [adminUser] = await knex<UserRow>("strapi_users")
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
  const adminRole = await knex("strapi_roles").where({ type: "admin" }).first();

  if (!adminRole) {
    throw new Error("Administrator role not found. Make sure roles are seeded first.");
  }

  await knex("strapi_users_roles").insert({
    user_id: adminUser.id,
    role_id: adminRole.id,
  });

  console.log("✅ Admin user seeded successfully!");
}
