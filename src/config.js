const mongoose = require('mongoose');
const connect = mongoose.connect("mongodb://127.0.0.1:27017/myDatabase");



connect.then(() => {
    console.log("Connected to the database successfully");
}).catch((err) => {
    console.log("Error connecting to the database: ", err);
});


// creat schema
const logunSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

// create model
const collection = new mongoose.model("users", logunSchema);

module.exports = collection;