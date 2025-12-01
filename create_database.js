const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Sandy@251"  
});

connection.query("CREATE DATABASE IF NOT EXISTS restaurant", function (err) {
  if (err) throw err;
  console.log("Database 'restaurant' created successfully!");
  connection.end();
});

