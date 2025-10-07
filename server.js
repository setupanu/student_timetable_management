// 1. Import required packages
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

// 2. Setup Express App
const app = express();
app.use(express.json());
app.use(cors());

// 3. MySQL Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Set to empty for default XAMPP
    database: 'timetable_db'
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Successfully connected to the MySQL database.');
});

// 4. API Endpoints (Routes)

// --- GET All Data ---
app.get('/api/data', (req, res) => {
    const queries = {
        students: 'SELECT * FROM students',
        subjects: 'SELECT * FROM subjects',
        teachers: 'SELECT * FROM teachers',
        classrooms: 'SELECT * FROM classrooms',
        timetable: 'SELECT * FROM timetable',
        enrollments: 'SELECT * FROM enrollments'
    };

    const results = {};
    const promises = Object.keys(queries).map(key => {
        return new Promise((resolve, reject) => {
            db.query(queries[key], (err, data) => {
                if (err) return reject(err);
                results[key] = data;
                resolve();
            });
        });
    });

    Promise.all(promises)
        .then(() => res.json(results))
        .catch(err => res.status(500).json({ error: err.message }));
});

// --- ADD New Items ---
function createAddEndpoint(tableName, requiredFields, resName) {
    const endpointName = resName || tableName;
    app.post(`/api/${endpointName}`, (req, res) => {
        const values = requiredFields.map(field => req.body[field]);
        const placeholders = requiredFields.map(() => '?').join(', ');
        const sql = `INSERT INTO ${tableName} (${requiredFields.join(', ')}) VALUES (${placeholders})`;

        db.query(sql, values, (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: `${endpointName} added successfully`, id: result.insertId });
        });
    });
}

createAddEndpoint('students', ['name']);
createAddEndpoint('subjects', ['name']);
createAddEndpoint('teachers', ['name']);
createAddEndpoint('classrooms', ['room']);
createAddEndpoint('timetable', ['day', 'time', 'subjectId', 'teacherId', 'classroomId']);

// --- DELETE Items ---
function createDeleteEndpoint(tableName, resName) {
    const endpointName = resName || tableName;
    app.delete(`/api/${endpointName}/:id`, (req, res) => {
        const id = req.params.id;
        const sql = `DELETE FROM ${tableName} WHERE id = ?`;
        db.query(sql, [id], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: `${endpointName} deleted successfully` });
        });
    });
}

createDeleteEndpoint('students');
createDeleteEndpoint('subjects');
createDeleteEndpoint('teachers');
createDeleteEndpoint('classrooms');
createDeleteEndpoint('timetable');


// 5. Start the Server
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});