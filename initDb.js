const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const client = new Client({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

const sql = fs.readFileSync(path.join(__dirname, 'setup.sql'), 'utf8');

async function init() {
  try {
    await client.connect();
    console.log('Connected to database for initialization');
    await client.query(sql);
    console.log('Database tables created successfully');
  } catch (err) {
    console.error('Database initialization failed:', err);
  } finally {
    await client.end();
  }
}

init();
