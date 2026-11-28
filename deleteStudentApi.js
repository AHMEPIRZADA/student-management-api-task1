require('dotenv').config();
const express = require('express');
const connectDB = require('./db/mongodb');
const Student = require('./models/studentModel');

const app = express();
const PORT = process.env.PORT || 2000;

connectDB();

app.delete('/api/students/:id', async (req, res) => {
    try {
        const studentId = req.params.id;
        const deleteStudent = await Student.findByIdAndDelete(studentId);

        if (!deleteStudent) {
            return res.status(404).json({ msg: 'Student Not Found' });
        }
        res.json({ msg: 'Student Deleted successfully' });
    } catch (error) {
        console.error("Error while deleting data: ", error);
        res.status(500).send("Server Error");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port no ${PORT}`);
});