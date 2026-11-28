require('dotenv').config();
const express = require('express');
const connectDB = require('./db/mongodb');
const Student = require('./models/studentModel');

const app = express();
const PORT = process.env.PORT || 2000;

connectDB();

app.use(express.json());

app.put('/api/students/:id', async (req, res) => {
    try {
        const studentId = req.params.id;
        const { name, email, age, course, city, isActive } = req.body;

        const updatedStudent = await Student.findByIdAndUpdate(
            studentId,
            { name, email, age, course, city, isActive },
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({ msg: "Student Not Found" });
        }
        res.json(updatedStudent);
    } catch (error) {
        console.log("Error updating Student Data: ", error);
        res.status(500).send("Server Error");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port no ${PORT}`);
});