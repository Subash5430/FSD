const express = require("express");
const app = express();
const PORT = 3000;

/* Set EJS as templating engine */
app.set("view engine", "ejs");

/* Sample data (Server-side data) */
const courses = [
  { id: 1, name: "JavaScript", duration: "2 Months", price: 3000 },
  { id: 2, name: "React", duration: "1.5 Months", price: 4000 },
  { id: 3, name: "Node.js", duration: "2 Months", price: 3500 },
];

/* Home Route – Course List */
app.get("/", (req, res) => {
  res.render("index", { courses });
});

/* Dynamic Route – Individual Course */
app.get("/course/:id", (req, res) => {
  const courseId = parseInt(req.params.id);
  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return res.send("Course not found");
  }

  res.render("course", { course });
});

/* Start Server */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
