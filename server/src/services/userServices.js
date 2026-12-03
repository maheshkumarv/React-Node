const pool = require("../config/db.js");

const getAllPostsService = async () => {
  const result = await pool.query("SELECT * FROM posts");
  return result.rows;
};
const getPostByIdService = async (id) => {
  const result = await pool.query("SELECT * FROM posts where id = $1", [id]);
  return result.rows[0];
};
const createPostService = async (title, posts) => {
  const result = await pool.query(
    "INSERT INTO posts (title,posts) VALUES ($1,$2) RETURNING *",
    [title, posts],
  );
  return result.rows[0];
};
const updatePostService = async (id, title, posts) => {
  console.log(
    "updatePostService called with id:",
    id,
    "title:",
    title,
    "posts:",
    posts,
  );
  const result = await pool.query(
    "UPDATE posts SET title=$1, posts=$2 WHERE id=$3 RETURNING *",
    [title, posts, id],
  );
  return result.rows[0];
};
const deletePostService = async (id) => {
  const result = await pool.query(
    "DELETE FROM posts WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0] ?? null;
};

module.exports = {
  createPostService,
  deletePostService,
  getAllPostsService,
  getPostByIdService,
  updatePostService,
};
