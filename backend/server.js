const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors(({
origin: "http://localhost:5173", credentials: true
})));
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: "localhost",
    user:"root",
    password: "Tharani@359",
    database: "todo",
});

db.connect((err) => {
    if (err){
        console.error("Database connection failed:", err);
    }else{
        console.log("Connected to database.");
        }
});

app.post("/post_todo", (req, res) => {
  const { task,priority,status } = req.body;
  const sql = "INSERT INTO data (task,priority,status) values (?,?,?)";
  db.query(sql, [task,priority,status], (err, result) => {
    if (err) {
      console.error("Error inserting task:", err);
      res.status(500).send("Error inserting task");
    } else {
      res.status(200).send("Student added task");
    }
  });
});

app.get("/get_todo", (req, res) => {
  const sql = "SELECT * from data";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching task:", err);
      res.status(500).send("Error fetching task");
    } else {
      res.status(200).json(result);
    }
  });
});

app.put("/put_todo/:id", (req, res) => {
  const { id } = req.params;
  const { task,priority,status } = req.body;
  const sql = "UPDATE data SET task=?, priority=?, status=? WHERE id=?";
  db.query(sql, [task,priority,status, id], (err, result) => {
    if (err) {
      console.error("Error updating student:", err);
      res.status(500).send("Error updating task");
    } else {
      res.status(200).send("Student updated successfully");
    }
  });
});

app.delete("/delete_todo/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM data WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting student:", err);
      res.status(500).send("Error deleting task");
    } else {
      res.status(200).send("Task deleted successfully");
    }
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
