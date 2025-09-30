import postgres from "postgres";

// conexão com o Neon
export const sql = postgres(
  "postgresql://neondb_owner:****************@ep-fragrant-cell-adpsllwr-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  { ssl: "require" }
);

export class DatabasePostgres {
  async create(video) {
    const result = await sql`
      INSERT INTO videos (title, description, duration)
      VALUES (${video.title}, ${video.description}, ${video.duration})
      RETURNING *;
    `;
    return result[0];
  }

  async list(search) {
    if (search) {
      return await sql`
        SELECT * FROM videos WHERE title ILIKE ${"%" + search + "%"}
      `;
    }
    return await sql`SELECT * FROM videos`;
  }

  async update(id, video) {
    const result = await sql`
      UPDATE videos
      SET title = ${video.title},
          description = ${video.description},
          duration = ${video.duration}
      WHERE id = ${id}
      RETURNING *;
    `;
    return result[0];
  }

  async delete(id) {
    await sql`DELETE FROM videos WHERE id = ${id}`;
  }
}
