const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Bhargavi@2101', // use your actual password
  database: 'test_app'
});

db.connect((err) => {
  if (err) console.error(err);
  else console.log('MySQL connected');
});

module.exports = db;
