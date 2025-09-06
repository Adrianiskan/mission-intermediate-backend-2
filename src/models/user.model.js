const db = require('../configs/db');


const createUser = async (userData) => {
  const { fullname, username, email, password } = userData;

  const query = `INSERT INTO users (fullname, username, email, password)
    VALUES (?, ?, ?, ?)`;

  const [result] = await db.execute(query, [fullname, username, email, password]);

  return result.insertId;
};


const findUserByEmail = async (email) => {
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);

  return rows[0];
};


module.exports = {
  createUser,
  findUserByEmail,
};