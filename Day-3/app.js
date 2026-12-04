// const fs = require("fs");

// Step-1
// fs.mkdir("Attendance", (err) => {
//   if (err) {
// console.log(err);
//     return;
//   }
//   console.log("folder created");
// });

// Step-2
// const allStudents = `Rahul\nPriya\nAman\nNeha`;
// fs.writeFile("./Attendance/attendance.txt", allStudents, (err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }

//   console.log("file created");
// });

// step-3
// fs.readFile("./Attendance/attendance.txt", "utf-8", (data, err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }

//   console.log("file data", data);
// });

//step-4
// fs.appendFile("./Attendance/attendance.txt", `\nNeha\nKaran`, (err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log("student name updated");
// });
