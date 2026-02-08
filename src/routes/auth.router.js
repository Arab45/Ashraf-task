const express = require("express");
const router = express.Router();
const authController = require("../controller/auth.controller");

router.post("/api/auth/register", authController.register);
router.post("/api/auth/login", authController.login);

module.exports = router;
