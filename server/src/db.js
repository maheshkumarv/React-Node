const pg = require("pg");

const pool = new pg.Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "1234",
  database: "authdb",
});

async function testConnection() {
  try {
    const { rows } = await pool.query("SELECT NOW()");
    console.log("PostgreSQL connected:", rows[0].now);
  } catch (error) {
    console.error("PostgreSQL connection failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

module.exports = pool;

if (require.main === module) {
  testConnection();
}
