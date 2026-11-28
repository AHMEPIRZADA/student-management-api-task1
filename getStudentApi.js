require('dotenv').config();
const express = require('express');
const connectDB = require('./db/mongodb');
const Student = require('./models/studentModel');

const app = express();
const PORT = process.env.PORT || 2000;

connectDB();

// Get All Students
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        console.error("Error fetching Students Data: ", error);
        res.status(500).send("Server Error");
    }
});

// Get Single Student by ID
app.get('/api/students/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ msg: 'Student Not Found' });
        }
        res.json(student);
    } catch (error) {
        console.error("Error fetching Student Data: ", error);
        res.status(500).send("Server Error");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port no ${PORT}`);
});