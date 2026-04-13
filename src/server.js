require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const express = require('express');
const path = require('path');

// Connect to database
connectDB();

const PORT = process.env.PORT || 4000;
const frontendDistPath = path.join(__dirname, '../../frontend/dist');
console.log(`Serving frontend from: ${frontendDistPath}`);
app.use(express.static(frontendDistPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDistPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
