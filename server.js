const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// DB connections
require('./config/mongo');
require('./config/mysql');

// Routes
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/orders', require('./routes/order.routes'));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
