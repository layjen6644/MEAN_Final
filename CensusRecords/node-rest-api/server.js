// Name: Layla Jenkins
// Assignment: 5.4 Final Practical Exam
// Date: 12/12/2026

const exppress = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
const port = 8000;
app.listen(port, () => {
    console.log(`Server is running on port${port}`);
});