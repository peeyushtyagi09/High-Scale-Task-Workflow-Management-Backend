const mongoose = require("mongoose");
const { MongoDb } = require('../example.env');

const connectdb = async () => {
    try {
        await mongoose.connect(MongoDb);
        console.log("Database connected successfully");
    } catch (err) {
        console.log("Database connection failed and this is the reason:", err);
    }
}

// The correct property is `module.exports`, not `module.export`
module.exports = { connectdb };