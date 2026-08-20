const http = require(`http`);
const url = require("url");
const fs = require("fs");
const path = require("path");

http.createServer(function (req, res) {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  let filePath = ``;

  if (pathname === "/" || pathname === "/home") {
    filePath = path.join(__dirname, "index.html");
  } else if (pathname === "/about") {
    filePath = path.join(__dirname, "about.html");
  } else if (pathname === "/contact") {
    filePath = path.join(__dirname, "contact-me.html");
  } else {
    filePath = path.join(__dirname, "404.html");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
}).listen(8080);
