import { Pool } from "pg";
const pool = new Pool({
  connectionString: "test",

  ssl: { rejectUnauthorized: false },
});

try {
  console.log("trying to connect");
  pool
    .connect()
    .then(() => console.log("✅ data base is connected"))
    .catch((err) => {
      console.error("❌ PostgreSQL connection error:", err);
      process.exit(1);
    });
} catch (err) {
  console.log("error while connecting");
}
export default pool;
