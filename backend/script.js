import express from "express";
import authRouter from "./authRouter.js";
import { connectDB } from "./Database/connection.js";
// import Product from "./models/Product.js";
import dotenv from "dotenv";
dotenv.config();

connectDB();
const app = express();

// Middleware
app.use(express.json());

// Use router
app.use("/auth", authRouter);

// Test route
app.get("/", (req, res) => {
  res.send("Main server running.....");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
