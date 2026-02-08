const express = require("express");
const router = express.Router();
const postController = require("../controller/post.controller");
const auth = require("../middleware/auth"); 
const optionalAuth = require("../middleware/optionalAuth"); 

router.post("/api/posts", auth, postController.createPost);
router.get("/api/posts", optionalAuth, postController.getPosts);
router.get("/api/posts/:slug", postController.getPostBySlug);
router.put("/api/posts/:id", auth, postController.updatePost);
router.delete("/api/posts/:id", auth, postController.deletePost);

module.exports = router;
