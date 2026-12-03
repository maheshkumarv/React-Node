const {
  createPostService,
  deletePostService,
  getAllPostsService,
  getPostByIdService,
  updatePostService,
} = require("../services/userServices");

// Standard response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({
    status,
    message,
    data,
  });
};

const createPost = async (req, res, next) => {
  const { title, posts } = req.body;
  try {
    const newPost = await createPostService(title, posts);
    handleResponse(res, 201, "Post created successfully", newPost);
  } catch (err) {
    next(err);
  }
};

const getAllPosts = async (req, res, next) => {
  try {
    const posts = await getAllPostsService();
    handleResponse(res, 200, "Posts fetched successfully", posts);
  } catch (err) {
    next(err);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await getPostByIdService(req.params.id);
    if (!post) return handleResponse(res, 404, "Posts not found");
    handleResponse(res, 200, "Post fetched successfully", post);
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  const { title, posts } = req.body;
  try {
    const post = await updatePostService(req.params.id, title, posts);
    if (!post) return handleResponse(res, 404, "Posts not found");
    handleResponse(res, 200, "Post updated successfully", post);
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const deletedPost = await deletePostService(req.params.id);
    if (!deletedPost) return handleResponse(res, 404, "Posts not found");
    handleResponse(res, 200, "Post Deleted successfully", deletedPost);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
};
