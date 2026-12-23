const express = require("express");
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  addComment,
  getComments
} = require("../controllers/blogController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Public read routes
router.get("/", getAllBlogs);
router.get("/:id", getBlogById);
router.get("/:id/comments", getComments);

// Authenticated routes
router.post("/", protect, createBlog);
router.put("/:id", protect, updateBlog);
router.delete("/:id", protect, deleteBlog);
router.post("/:id/comments", protect, addComment);

module.exports = router;
