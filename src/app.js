const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => res.json({ message: 'API is healthy...' }));
app.use('/api/products', productRoutes);

module.exports = app;
