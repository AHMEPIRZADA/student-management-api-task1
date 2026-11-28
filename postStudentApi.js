require('dotenv').config();
const express = require('express');
const connectDB = require('./db/mongodb');
const Student = require('./models/studentModel');

const app = express();
const PORT = process.env.PORT || 2000;

connectDB();

app.use(express.json());

app.post('/api/students', async (req, res) => {
    try {
        const { name, email, age, course, city, isActive } = req.body;

        const newStudent = new Student({
            name,
            email,
            age,
            course,
            city,
            isActive
        });

        const student = await newStudent.save();
        res.status(201).json(student);
    } catch (error) {
        console.log("Error saving Data: ", error);
        res.status(400).json({ msg: "Invalid data or server error", error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port no ${PORT}`);
});