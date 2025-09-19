-- PostgreSQL schema for Student Monitoring App

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL, -- student, parent, teacher, admin
    parent_contact VARCHAR(20)
);

CREATE TABLE rfid_events (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES users(id),
    event_type VARCHAR(20), -- bus-entry, bus-exit, class-entry, class-exit
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    timestamp TIMESTAMP
);

CREATE TABLE bus_locations (
    id SERIAL PRIMARY KEY,
    bus_id VARCHAR(20),
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    timestamp TIMESTAMP
);

CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES users(id),
    status VARCHAR(10), -- present, absent
    timestamp TIMESTAMP
);

CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    barcode VARCHAR(50) UNIQUE,
    title VARCHAR(100),
    author VARCHAR(100),
    status VARCHAR(20) -- available, issued
);

CREATE TABLE library_transactions (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES users(id),
    book_id INTEGER REFERENCES books(id),
    issued_date TIMESTAMP,
    returned_date TIMESTAMP
);

CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    message TEXT,
    type VARCHAR(20),
    timestamp TIMESTAMP
);
