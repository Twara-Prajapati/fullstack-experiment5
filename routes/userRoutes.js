const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const validateUser = require("../middleware/validateUser");

// GET users
router.get("/", userController.getUsers);

// POST user
router.post("/", validateUser, userController.createUser);

module.exports = router;