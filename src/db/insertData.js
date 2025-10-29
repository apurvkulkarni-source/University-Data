const fs = require("fs");
const { Client, Pool } = require("pg");

// PostgreSQL connection
const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "university_db",
  password: "1234",
  port: 5432,
});

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "university_db",
  password: "1234",
  port: 5432,
});

async function insertUniversities() {
  try {
    await client.connect();

    // Read JSON data
    const data = JSON.parse(
      fs.readFileSync("new_university_data.json", "utf-8")
    );

    for (const [universityName, details] of Object.entries(data)) {
      // Add name field explicitly
      details.university_name = universityName;

      if (!details.cope6_id || details.cope6_id === "N/A") {
        console.warn(`⚠️ Skipping ${universityName}: missing cope6_id`);
        continue;
      }

      // Get all keys (columns)
      const columns = Object.keys(details);
      const values = Object.values(details);

      // Convert "N/A" to null for SQL safety
      const sanitizedValues = values.map((v) => (v === "N/A" ? null : v));

      // Build SQL
      const query = `
        INSERT INTO universities (${columns.map((c) => `"${c}"`).join(", ")})
        VALUES (${columns.map((_, i) => `$${i + 1}`).join(", ")})
        ON CONFLICT ("cope6_id") DO NOTHING;
      `;

      await client.query(query, sanitizedValues);
      console.log(`✅ Inserted: ${universityName}`);
    }
  } catch (err) {
    console.error("❌ Error inserting data:", err);
  } finally {
    await client.end();
  }
}
async function insertUniversitiesNew(universities) {
  if (!universities.length) return;

  const client = await pool.connect();
  try {
    // console.log(universities);
    const cols = Object.keys(universities[0]);
    const values = universities.flatMap((u) => cols.map((c) => u[c]));
    const placeholders = universities
      .map(
        (_, i) =>
          `(${cols.map((_, j) => `$${i * cols.length + j + 1}`).join(", ")})`
      )
      .join(", ");

    const query = `
      INSERT INTO all_universities (${cols.join(", ")})
      VALUES ${placeholders}
      ON CONFLICT (name) DO NOTHING;
    `;

    await client.query(query, values);
  } catch (err) {
    console.error("❌ Error inserting batch:", err);
  } finally {
    client.release();
  }
}

async function insertProgramData(programs) {
  if (!programs.length) return;

  const client = await pool.connect();
  try {
    const cols = Object.keys(programs[0]);
    const values = programs.flatMap((u) => cols.map((c) => u[c]));

    const placeholders = programs
      .map(
        (_, i) =>
          `(${cols.map((_, j) => `$${i * cols.length + j + 1}`).join(", ")})`
      )
      .join(", ");

    const query = `
      INSERT INTO programs (${cols.join(", ")})
      VALUES ${placeholders}
      ON CONFLICT (ope6_id, course_title) DO NOTHING;
    `;

    await client.query(query, values);
    console.log(`✅ Inserted ${programs.length} programs successfully.`);
  } catch (err) {
    console.error("❌ Error inserting batch:", err);
  } finally {
    client.release();
  }
}

// insertUniversities();

module.exports = {
  insertUniversities,
  insertUniversitiesNew,
  insertProgramData,
};
