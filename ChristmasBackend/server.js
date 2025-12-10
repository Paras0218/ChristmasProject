const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "prs4902"
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected");
});

// Save user API
/* app.post("/save-user", (req, res) => {
  const { uid, name, email, photo } = req.body;

  const sql = `INSERT INTO users (uid, name, email, photo)
               VALUES (?, ?, ?, ?)`;

  db.query(sql, [uid, name, email, photo, name, email, photo], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ status: "User Saved" });
  });
}); */
app.post("/save-user", (req, res) => {
  const { uid, name, email, photo } = req.body;

  const sql = `
    INSERT IGNORE INTO users (uid, name, email, photo)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [uid, name, email, photo], (err, result) => {
    if (err) return res.status(500).send(err);

    if (result.affectedRows === 0) {
      return res.send({ status: "Already Exists" });
    }

    res.send({ status: "User Saved" });
  });
});


app.listen(5000, () => console.log("Server running on port 5000"));