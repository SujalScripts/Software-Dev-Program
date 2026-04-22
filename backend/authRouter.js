import express from "express";
import User from "./models/User.js";
import { sendEmail } from "./utils/mailer.js";

const router = express.Router();

let users = [
  { username: "admin", password: "1234" },
  { username: "sujal", password: "9999" }
];

// LOGIN
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

// UPDATE
router.put("/update", (req, res) => {
  const { username, newPassword } = req.body;

  const user = users.find((u) => u.username === username);

  if (user) {
    user.password = newPassword;
    res.json({ message: "Password updated", users });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// DELETE
router.delete("/delete/:username", (req, res) => {
  const { username } = req.params;

  const index = users.findIndex((u) => u.username === username);

  if (index !== -1) {
    users.splice(index, 1);
    res.json({ message: "User deleted", users });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// SIGNUP + EMAIL
router.post("/signup", async (req, res) => {
  const { email, password, name } = req.body;

  try {
    await User.create({ email, password, name });

    // ✅ send email here (not separate function)
    await sendEmail(
      email,
      "Welcome 🎉",
      "Your account has been created successfully!"
    );

    res.status(200).json({ message: "Signup successful + email sent" });
  } catch (error) {
    res.status(500).json({ message:error.message });
  }
});

export default router;