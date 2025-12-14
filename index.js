// const express = require('express')
import express from "express"; 
const app = express();
const port = 3000;

app.set("view engine", "hbs");
app.set("views", "scr/views");
app.use("asset", express.static("scr/Asset"));

app.get("/", (req, res) => {
   res.render("index");

   // send('HELLO WORLD!!!!!!!!!!!!!!!!!!!!!!');
 });
app.get("/Asset", (req, res) => {
  res.send("Static path configured");
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});