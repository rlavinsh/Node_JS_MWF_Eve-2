const http = require("http");

// http://localhost/books -> get all books
// http://localhost/books/id-> get a single book

// GET POST PUT PATCH DELETE

const app = http.createServer((request, response) => {
  //   console.log(request);
  console.log(request.url);
  console.log(request.method);

  response.end("my first server");
});

app.listen(5001, () => {
  console.log("server running on port 5001");
});

// console.log(http);
