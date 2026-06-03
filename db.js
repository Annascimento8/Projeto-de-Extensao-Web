const mysql = require('mysql2');
const { userInfo } = require('os');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'catolica',
    database: 'userdb',
    port: 3306
});

db.connect(err =>{
    if (err) throw err;
    console.log('conectado ao banco de dados');
});

module.exports = db;