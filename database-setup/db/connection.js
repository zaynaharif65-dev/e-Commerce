const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("mongodb connected");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });