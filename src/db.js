const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'Lokesh@123',
  database: process.env.DB_NAME || 'demodb',
  port: process.env.DB_PORT || 5432,
});

pool.on('connect', () => {
  console.log('PostgreSQL Connected');
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};
