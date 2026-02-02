const express = require("express");
const {PORT} = require('./example.env');
const { connectdb } = require('./db/db');

const cors = require("cors");
const helmet = require("helmet");

const app = express();


// security
app.use(cors());
app.use(helmet());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Hello World");
});

// connecting mongodb
connectdb();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});

