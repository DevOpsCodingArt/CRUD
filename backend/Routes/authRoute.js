const express = require("express");
const { signUP, login } = require("../Controller/Auth/authController");

const authRouter = express.Router();

// Example: Signup route
authRouter.post("/signup", signUP);

// Example: Login route
authRouter.post("/login", login);

module.exports = authRouter;
