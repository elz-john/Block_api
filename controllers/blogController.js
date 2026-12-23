const mongoose = require("mongoose");
const Blog = require("../models/Blog");
const asyncHandler = require("../utils/asyncHandler");

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

exports.createBlog = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content || !title.trim() || !content.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title and content are required",
      data: null
    });
  }

  const blog = await Blog.create({
    title: title.trim(),
    content: content.trim(),
    author: req.user._id
  });

  return res.status(201).json({
    success: true,
    message: "Blog created successfully",
    data: blog
  });
});

exports.getAllBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find()
    .populate("author", "name email")
    .sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    message: "Blogs fetched successfully",
    data: blogs
  });
});

exports.getBlogById = asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid blog ID", data: null });
  }
  const blog = await Blog.findById(req.params.id)
    .populate("author", "name email")
    .populate("comments.user", "name");

  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog not found", data: null });
  }
  return res.status(200).json({ success: true, message: "Blog fetched successfully", data: blog });
});

exports.updateBlog = asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid blog ID", data: null });
  }
  const { title, content } = req.body;
  if (title === undefined && content === undefined) {
    return res.status(400).json({ success: false, message: "Provide title or content to update", data: null });
  }
  if ((title !== undefined && !String(title).trim()) ||
      (content !== undefined && !String(content).trim())) {
    return res.status(400).json({ success: false, message: "Title and content cannot be empty", data: null });
  }

  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog not found", data: null });
  }
  if (blog.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: "You are not allowed to update this blog", data: null });
  }

  if (title !== undefined) blog.title = title.trim();
  if (content !== undefined) blog.content = content.trim();
  await blog.save();

  return res.status(200).json({ success: true, message: "Blog updated successfully", data: blog });
});

exports.deleteBlog = asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid blog ID", data: null });
  }
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog not found", data: null });
  }
  if (blog.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: "You are not allowed to delete this blog", data: null });
  }

  await blog.deleteOne();
  return res.status(200).json({ success: true, message: "Blog deleted successfully", data: {} });
});

exports.addComment = asyncHandler(async (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ success: false, message: "Comment text is required", data: null });
  }
  if (!validId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid blog ID", data: null });
  }

  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog not found", data: null });
  }

  blog.comments.push({ user: req.user._id, text: text.trim() });
  await blog.save();

  const comment = blog.comments[blog.comments.length - 1];
  return res.status(201).json({ success: true, message: "Comment added successfully", data: comment });
});

exports.getComments = asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid blog ID", data: null });
  }
  const blog = await Blog.findById(req.params.id).populate("comments.user", "name");
  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog not found", data: null });
  }
  return res.status(200).json({ success: true, message: "Comments fetched successfully", data: blog.comments });
});
