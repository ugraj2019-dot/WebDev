// const fs = require("fs");
// fs.writeFile("tutorial.txt", "This is a tutorial file. ", (err) => {
//   if (err) {
//     console.error("Error writing file:", err);
//   } else {
//     console.log("File written successfully.");
//   }
// });
// fs.readFile("tutorial.txt", "utf8", (err, data) => {
//   if (err) {
//     console.error("Error reading file:", err);
//     return;
//   }
//   console.log("File content:", data);
// });

// import chalk from "chalk";
// import getScore from "./utils.js";
// import { getMessage } from "./utils.js";

// const person1 = "Alice";
// const person2 = "Bob";

// const score = getScore();
// const message = getMessage(score);

// console.log(
//   chalk.red.bold(`Love score between ${person1} and ${person2}: ${score}`),
// );
// console.log(chalk.green(message));

const http = require("http");
const url = require("url");
const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Welcome to the node js server");
  } else if (req.url === "/about") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end(`
    <h1>This is a heading tag</h1>
    <p> This is about me page</p>
    `);
  } else if (req.url === "/contact") {
    const Obj = {
      name: "Ugraj Bhandari",
      contact: 9823455467,
    };
    res.writeHead(200, { "content-type": "application/JSON" });
    res.end(JSON.stringify(Obj));
  } else if (req.url.startsWith("/hello")) {
    const parsedURL = url.parse(req.url, true);
    const name = parsedURL.query.name || "Guest";

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`Hello, ${name}!`);
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Page not found");
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
