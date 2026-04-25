-- Drop tables if they exist
DROP TABLE IF EXISTS requests;
DROP TABLE IF EXISTS users;

-- Create Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'USER' -- 'USER' or 'MANAGER'
);

-- Create Requests Table
CREATE TABLE requests (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    requested_by INT REFERENCES users(id),
    type VARCHAR(50) NOT NULL, -- 'LEAVE', 'EXPENSE', 'GENERAL'
    status VARCHAR(50) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Insert a test manager (password: manager123)
-- INSERT INTO users (username, password, role) VALUES ('admin', '$2a$10$YourHashedPasswordHere', 'MANAGER');
