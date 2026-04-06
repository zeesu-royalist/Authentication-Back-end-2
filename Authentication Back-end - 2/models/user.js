const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://first_db:7ZcNScjmDdiGVjVT@first-db.unsttx9.mongodb.net/user')
    .then(() => {
        console.log("MongoDB Connected......");
    })
    .catch((err) => {
        console.error("MongoDB Connection Error......", err);
    });

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true   
    },
    email: {
        type: String,
        required: true,
        unique: true    
    },
    password: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        min: 1          
    }
});

// Global error listener (extra safety)
mongoose.connection.on('error', (err) => {
    console.error("⚠️ MongoDB Runtime Error:", err);
});

module.exports = mongoose.model("User", userSchema);