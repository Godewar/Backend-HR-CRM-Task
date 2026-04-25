const db = require('../db');

const User = {
  async create({ username, password, role }) {
    const query = 'INSERT INTO users(username, password, role) VALUES($1, $2, $3) RETURNING id, username, role';
    const values = [username, password, role || 'USER'];
    const { rows } = await db.query(query, values);
    return rows[0];
  },

  async findByUsername(username) {
    const query = 'SELECT * FROM users WHERE username = $1';
    const { rows } = await db.query(query, [username]);
    return rows[0];
  },

  async findById(id) {
    const query = 'SELECT id, username, role FROM users WHERE id = $1';
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }
};

module.exports = User;
