const express = require("express");

const app = express();

/// middlewares :::

/// all (get , post , put , patch , delete)
///==> http requests methods

app.get("/home", (req, res, next) => {
  res.send("<h1>welcome to home page</h1>");
});

app.get("/about", (req, res, next) => {
  res.send("<h1>welcome to about page</h1>");
});

app.get("/contact", (req, res, next) => {
  res.send("<h1>welcome to contact page</h1>");
});
app.listen(8000, () => console.log("server run on port 8000"));
