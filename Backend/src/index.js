require('reflect-metadata');
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { AppDataSource } = require('./config/data-source.js');
const questionRoutes = require('./routes/questionRoutes.js');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/questions', questionRoutes);

AppDataSource.initialize()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Database connection error:", err);
    });
