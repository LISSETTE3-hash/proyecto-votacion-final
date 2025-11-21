const express = require("express");
const passport = require("passport");
const { login } = require("../controllers/authController.js");

const router = express.Router();

// Login normal
router.post("/login", login);

// Login con Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Callback
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    res.json({
      msg: "Autenticado con Google",
      usuario: req.user
    });
  }
);

module.exports = router;
