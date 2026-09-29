// Write a node,hs prorgam to create a basic http server that handles different url routes
// // the serveer should:
// // display "Home page " when the user visits :/
// // display "About page" when the user visits / about
// // return a 404 status code and display" page not found" for any invald url
// // Provide a link to return to the home page on the 404 page
// // run the server on port 3000

const http = require("http");

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Home page");
  } else if (url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("About page");
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end('<h1>404 - Page not found</h1><a href="/">Return to Home page</a>');
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});