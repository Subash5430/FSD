const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 3000;

/* Middleware */
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

/* Set EJS */
app.set("view engine", "ejs");

/* Dummy user credentials */
const USER = {
  username: "admin",
  password: "1234",
};

/* Login Page */
app.get("/", (req, res) => {
  res.render("login");
});

/* Handle Login */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    // Create session cookie
    res.cookie("session_user", username, {
      maxAge: 60 * 1000, // 1 minute session
      httpOnly: true,
    });

    res.redirect("/welcome");
  } else {
    res.send("Invalid credentials");
  }
});

/* Middleware to protect routes */
function checkSession(req, res, next) {
  if (req.cookies.session_user) {
    next();
  } else {
    res.redirect("/");
  }
}

/* Welcome Page (Protected) */
app.get("/welcome", checkSession, (req, res) => {
  res.render("welcome", { user: req.cookies.session_user });
});

/* Logout */
app.get("/logout", (req, res) => {
  res.clearCookie("session_user");
  res.redirect("/");
});

/* Start Server */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
