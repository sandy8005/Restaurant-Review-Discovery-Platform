const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Sandy@251",
  database: "restaurant"
});

const sql = `
INSERT INTO dishes (name, description, image_url)
VALUES 
('Burger', 'Delicious cheeseburger', ''),
('Pizza', 'Pepperoni pizza', ''),
('Pasta', 'Creamy white sauce pasta', '');
`;

db.query(sql, (err) => {
  if (err) throw err;
  console.log("Sample dishes added!");
  db.end();
});

