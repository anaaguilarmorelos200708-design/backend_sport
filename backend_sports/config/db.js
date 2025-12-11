const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  port: 3306, 
  user: 'ana',
  password: '27092022',
  database: 'sports'
});

db.connect((err) => {
  if (err) {
    console.error('Error conectando:', err);
    process.exit(1);
  }
  console.log('Conectado a MySQL');
});

module.exports = db;