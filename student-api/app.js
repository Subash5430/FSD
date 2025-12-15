const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// In-memory student storage
let students = [];

/**
 * 1️⃣ Add a student (POST)
 * URL: POST /students
 */
app.post("/students", (req, res) => {
  const { rollNo, name, course } = req.body;

  if (!rollNo || !name || !course) {
    return res.status(400).json({
      error: "rollNo, name and course are required"
    });
  }

  // Check duplicate roll number
  const exists = students.find(s => s.rollNo === rollNo);
  if (exists) {
    return res.status(409).json({
      error: "Student with this roll number already exists"
    });
  }

  const student = { rollNo, name, course };
  students.push(student);

  res.status(201).json({
    message: "Student added successfully",
    student
  });
});

/**
 * 2️⃣ Retrieve all students (GET)
 * URL: GET /students
 */
app.get("/students", (req, res) => {
  res.json({
    totalStudents: students.length,
    students
  });
});

/**
 * 3️⃣ Delete a student by roll number (DELETE)
 * URL: DELETE /students/:rollNo
 */
app.delete("/students/:rollNo", (req, res) => {
  const rollNo = req.params.rollNo;

  const index = students.findIndex(s => s.rollNo === rollNo);

  if (index === -1) {
    return res.status(404).json({
      error: "Student not found"
    });
  }

  const deletedStudent = students.splice(index, 1);

  res.json({
    message: "Student deleted successfully",
    student: deletedStudent[0]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Student API running at http://localhost:${PORT}`);
});
