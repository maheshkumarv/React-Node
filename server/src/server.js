const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
const pool = require("./config/db.js");
const postsRouter = require("./routes/postsRouter.js");
const errorHandler = require("./middlewares/errorHandler.js");
const createPostsTable = require("./data/createPostsTable.js");

dotenv.config();

const PORT = process.env.PORT || 3001;

// middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api", postsRouter);

// Error handling middleware
app.use(errorHandler);

// create table before starting server
createPostsTable();

// Testing postgres connection
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  res.send(`Connected to database: ${result.rows[0].current_database}`);
});

// server running

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
