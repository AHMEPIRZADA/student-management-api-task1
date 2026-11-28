const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        age: {
            type: Number,
            required: true
        },
        course: {
            type: String,
            required: true
        },
        city: {
            type: String,
            required: false
        },
        isActive: {
            type: Boolean,
            default: true,
            required: false
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);