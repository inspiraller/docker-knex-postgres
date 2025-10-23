import { Knex } from "knex";

interface RoleSeed {
  name: string;
  description: string;
  type: string;
}

export async function seed(knex: Knex): Promise<void> {
  console.log("🔹 Seeding roles...");

  // Insert default roles
  const roles: RoleSeed[] = [
    {
      name: "Administrator",
      description: "Full access to the system",
      type: "admin"
    },
    {
      name: "Editor",
      description: "Can edit content",
      type: "editor"
    },
    {
      name: "Author",
      description: "Can create and edit own content",
      type: "author"
    }
  ];

  for (const role of roles) {
    await knex("strapi_roles").insert(role).onConflict('name').ignore();
  }

  console.log("✅ Roles seeded successfully!");
}
