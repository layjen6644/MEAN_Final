
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const censusRoutes = require('./routes/census.routes');

console.log('1. Census routes file loaded');

const app = express();

app.use(cors());
app.use(express.json());

console.log('2. Before mounting routes');

app.use('/api', censusRoutes);

console.log('3. Census routes mounted');

// Temporary test route
app.get('/test', (req, res) => {
    res.send('Express is working!');
});

mongoose.connect('mongodb://127.0.0.1:27017/census-records')
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.log('Error connecting to MongoDB:', error);
    });

app.listen(8000, () => {
    console.log('Server is running on port 8000');
});
