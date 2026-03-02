const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Ensure you are connecting to gigWorkerDB as seen in your Compass
mongoose.connect('mongodb://127.0.0.1:27017/gigWorkerDB')
    .then(() => console.log("✅ Connected to gigWorkerDB"))
    .catch(err => console.log(err));

// Use these prefixes for your routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/jobs', require('./routes/jobs'));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));