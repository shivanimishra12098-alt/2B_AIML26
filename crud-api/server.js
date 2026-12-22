const express = require("express");
const app = express();
//middleware
app.use(express.json());
//temporary student data
const students = [
  { id: 1, name: "John Doe", age: 20 },
  { id: 2, name: "Jane Smith", age: 22 },
  { id: 3, name: "Mike Johnson", age: 19 },
];
app.get("/students", (req, res) => {
  res.json(students);
});
//start server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course,
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});
app.put("/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find((s) => s.id === studentId);
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  student.name = req.body.name;
  student.course = req.body.course;
  res.json(student);
});
