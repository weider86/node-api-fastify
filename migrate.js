import postgres from "postgres";

const sql = postgres(
  "postgresql://neondb_owner:********@ep-fragrant-cell-adpsllwr-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require",
  { ssl: "require" }
);

async function migrate() {
  await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;
  await sql`
    CREATE TABLE IF NOT EXISTS videos (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      duration INT
    )
  `;
  console.log("✅ Tabela 'videos' criada com sucesso!");
  process.exit();
}

migrate();
