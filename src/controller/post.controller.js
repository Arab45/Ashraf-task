const Post = require("../models/post.model");
const mongoose = require("mongoose");


exports.createPost = async (req, res) => {
  try {
    const { title, content, tags, status } = req.body;

    const post = await Post.create({
      title,
      content,
      tags,
      status,
      author: req.user.id,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getPosts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      tag,
      author,
      status,
    } = req.query;

    const query = {
      deletedAt: null,
    };

    // 🔐 Visibility rules
    if (!req.user) {
      query.status = "published";
    } else if (status) {
      if (status === "draft") {
        query.author = req.user.id;
        query.status = "draft";
      } else {
        query.status = "published";
      }
    } else {
      query.status = "published";
    }

    // 🔍 Search
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    // 🏷 Tag filter
    if (tag) {
      query.tags = tag;
    }

    // 👤 Author filter
    if (author && mongoose.Types.ObjectId.isValid(author)) {
      query.author = author;
    }

    const posts = await Post.find(query)
      .populate("author", "username email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Post.countDocuments(query);

    res.json({
      page: Number(page),
      limit: Number(limit),
      total,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getPostBySlug = async (req, res) => {
  try {
    const post = await Post.findOne({
      slug: req.params.slug,
      status: "published",
      deletedAt: null,
    }).populate("author", "username email");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post || post.deletedAt) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    Object.assign(post, req.body);
    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post || post.deletedAt) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    post.deletedAt = new Date();
    await post.save();

    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
