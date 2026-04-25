const db = require('../db');

const Request = {
  async create({ title, description, requested_by, type }) {
    const query = `
      INSERT INTO requests(title, description, requested_by, type, status) 
      VALUES($1, $2, $3, $4, 'PENDING') 
      RETURNING *
    `;
    const values = [title, description, requested_by, type];
    const { rows } = await db.query(query, values);
    return rows[0];
  },

  async getAll({ status, type }) {
    let query = `
      SELECT r.*, u.username as requester_name 
      FROM requests r 
      JOIN users u ON r.requested_by = u.id
    `;
    const values = [];
    let count = 1;

    const filters = [];
    if (status) {
      filters.push(`r.status = $${count++}`);
      values.push(status);
    }
    if (type) {
      filters.push(`r.type = $${count++}`);
      values.push(type);
    }

    if (filters.length > 0) {
      query += ' WHERE ' + filters.join(' AND ');
    }

    query += ' ORDER BY r.created_at DESC';
    
    const { rows } = await db.query(query, values);
    return rows;
  },

  async findById(id) {
    const query = 'SELECT * FROM requests WHERE id = $1';
    const { rows } = await db.query(query, [id]);
    return rows[0];
  },

  async updateStatus(id, status) {
    const query = 'UPDATE requests SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *';
    const { rows } = await db.query(query, [status, id]);
    return rows[0];
  }
};

module.exports = Request;
