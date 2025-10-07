-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS timetable_db;

-- Use the created database
USE timetable_db;

-- Table for students
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- Table for subjects
CREATE TABLE subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- Table for teachers
CREATE TABLE teachers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- Table for classrooms
CREATE TABLE classrooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room VARCHAR(255) NOT NULL
);

-- Table for the main timetable schedule
CREATE TABLE timetable (
    id INT AUTO_INCREMENT PRIMARY KEY,
    day VARCHAR(20) NOT NULL,
    time VARCHAR(20) NOT NULL,
    subjectId INT,
    teacherId INT,
    classroomId INT,
    FOREIGN KEY (subjectId) REFERENCES subjects(id) ON DELETE SET NULL,
    FOREIGN KEY (teacherId) REFERENCES teachers(id) ON DELETE SET NULL,
    FOREIGN KEY (classroomId) REFERENCES classrooms(id) ON DELETE SET NULL
);

-- Table to link students to subjects (enrollments)
CREATE TABLE enrollments (
    studentId INT,
    subjectId INT,
    PRIMARY KEY (studentId, subjectId),
    FOREIGN KEY (studentId) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (subjectId) REFERENCES subjects(id) ON DELETE CASCADE
);

-- Insert some sample data to start with (optional)
INSERT INTO students (name) VALUES ('Annewasha K.'), ('Rohan Sharma');
INSERT INTO subjects (name) VALUES ('Computer Networks'), ('Database Systems'), ('Web Technology');
INSERT INTO teachers (name) VALUES ('Prof. Gupta'), ('Dr. Singh');
INSERT INTO classrooms (room) VALUES ('Room 101'), ('CSE Lab');
INSERT INTO enrollments (studentId, subjectId) VALUES (1, 1), (1, 2), (2, 2), (2, 3);