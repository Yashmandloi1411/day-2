const express = require("express");

const app = express();

const bodyparser = require("body-parser");

app.use(bodyparser.json());

let notes = [];

app.post("/notes", (req, res) => {
  console.log(req.body); // frontend se ayga

  notes.push(req.body); // frontend se jo arha ha usko push kardo notes variable me
  res.send("notes created"); // backend ne bhaja
});

app.get("/notes", (req, res) => {
  res.send(notes);
});

//params
app.delete("/notes/:index", (req, res) => {
  const index = req.params.index;
  delete notes[req.params.index];
  res.send(`notes deleted successfully${index}`);
});

app.listen(3000, () => {
  console.log("server is running at 3000");
});
