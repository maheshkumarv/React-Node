const pool = require("../config/db.js");

const createPostsTable = async () => {
  const queryText = `CREATE TABLE IF NOT EXISTS posts(
    id SERIAL PRIMARY KEY,
    name varchar(100) NOT NULL,
    posts TEXT NOT NULL

)`;
  try {
    pool.query(queryText);
    console.log("Posts table created if not exists");
  } catch (error) {
    console.log("Error creating posts table : ", error);
  }
};

module.exports = createPostsTable;
