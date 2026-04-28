const express = require("express");
const app = express();
app.use(express.json());

let students = [
  { id: 1, name: "Ali Hassan", age: 20 },
  { id: 2, name: "Sara Ahmed", age: 22 },
];

let courses = [
  { id: 1, title: "Introduction to Programming" },
  { id: 2, title: "Data Structures" },
];

let nextStudentId = 3;
let nextCourseId  = 3;


// GET /students — get all
app.get("/students", (req, res) => {
  res.status(200).json({ status: 200, data: students });
});

// GET /students/:id — get one
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ status: 404, message: "Student not found" });
  res.status(200).json({ status: 200, data: student });
});

// POST /students — create
app.post("/students", (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) return res.status(400).json({ status: 400, message: "name and age are required" });
  const student = { id: nextStudentId++, name, age };
  students.push(student);
  res.status(201).json({ status: 201, message: "Student created", data: student });
});

// PUT /students/:id — update
app.put("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ status: 404, message: "Student not found" });
  const { name, age } = req.body;
  if (!name || !age) return res.status(400).json({ status: 400, message: "name and age are required" });
  students[index] = { id: students[index].id, name, age };
  res.status(200).json({ status: 200, message: "Student updated", data: students[index] });
});

// DELETE /students/:id — delete
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ status: 404, message: "Student not found" });
  students.splice(index, 1);
  res.status(200).json({ status: 200, message: "Student deleted" });
});

//  Courses 

// GET /courses — get all
app.get("/courses", (req, res) => {
  res.status(200).json({ status: 200, data: courses });
});

// GET /courses/:id — get one
app.get("/courses/:id", (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ status: 404, message: "Course not found" });
  res.status(200).json({ status: 200, data: course });
});

// POST /courses — create
app.post("/courses", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ status: 400, message: "title is required" });
  const course = { id: nextCourseId++, title };
  courses.push(course);
  res.status(201).json({ status: 201, message: "Course created", data: course });
});

// PUT /courses/:id — update
app.put("/courses/:id", (req, res) => {
  const index = courses.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ status: 404, message: "Course not found" });
  const { title } = req.body;
  if (!title) return res.status(400).json({ status: 400, message: "title is required" });
  courses[index] = { id: courses[index].id, title };
  res.status(200).json({ status: 200, message: "Course updated", data: courses[index] });
});

// DELETE /courses/:id — delete
app.delete("/courses/:id", (req, res) => {
  const index = courses.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ status: 404, message: "Course not found" });
  courses.splice(index, 1);
  res.status(200).json({ status: 200, message: "Course deleted" });
});

app.listen(3001, () => console.log("Server running on http://localhost:3001"));