require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const { connect } = require("mongoose");
const connectDB = require("./Config/db");
const authRouter = require("./Routes/authRoute");
const pageNotFound = require("./Controller/Error/pageNotFound");
const app = express();
const PORT = process.env.PORT_NO || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Basic route
app.use("/auth", authRouter);
app.use(pageNotFound);

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
});
