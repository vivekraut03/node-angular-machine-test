const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/categories', require('./routes/category.routes'));
app.use('/api/products', require('./routes/product.routes')); // ✅ THIS LINE

// Test route
app.get('/', (req, res) => {
  res.send('Backend is running');
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
