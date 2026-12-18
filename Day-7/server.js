// /student -> GET -> All Students Detail
// /student -> POST -> Student Created Successfully
// / student -> PUT -> Student Detail Updated
// /student -> PATCH -> Student Name Updated
// /student -> DELETE -> Student Deleted

// /allBooks -> GET -> All Books Fetched
// /createBook ->POST -> Book Created Successfully
// /updateBook -> PUT ->Book Details Updated
// /updateBook-> PATCH ->Author Name Changed
// /deleteBook-> DELETE ->Book Deleted successfully

const express = require("express");

// ish express ka ek instance banaunga

const app = express();

app.get("/", (req, res) => {
  res.send("yeah express ka server hein");
});

app.get("/student", (req, res) => {
  res.send("All Students Detail");
});

app.post("/student", (req, res) => {
  res.send("Student Created Successfully");
});

app.put("/student", (req, res) => {
  res.send("Student Detail Updated");
});

app.listen(5001, () => {
  console.log("mera server run ho raha hein 5001");
});
