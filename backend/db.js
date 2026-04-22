const dotenv = require("dotenv");
dotenv.config();
const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.HOST_DB,
  user: process.env.USER_DB,
  password: process.env.PASS_DB,
  database: process.env.NAME_DB,
});

db.getConnection((err) => {
  if (err) {
    console.error("Ошибка подключения к MySQL:", err);
    return;
  }

  console.log("Подключено к MySQL");
});

module.exports = { db };
