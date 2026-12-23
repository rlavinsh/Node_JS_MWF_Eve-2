const express = require("express");

const app = express();

let students = [
  { id: 1, name: "Rahul", course: "Node" },
  { id: 2, name: "Aman", course: "React" },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bhai server chal raha hein paise lagh rahe hein");
});

app.get("/allStudents", (req, res) => {
  res.send(students);
});

app.post("/createStudents", (req, res) => {
  console.log("naya data", req.body);
  let newStudent = req.body;
  students.push(newStudent);
  res.send("Student Added");
});

app.listen(5001, () => {
  console.log("server run ho raha hein 5001");
});
