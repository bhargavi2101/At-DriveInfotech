const mongoose = require('mongoose');

const MONGO_URI =
  'mongodb+srv://deotarebhargavi_db_user:Bhargavi2101@cluster0.j7gspje.mongodb.net/?appName=Cluster0'
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB Atlas connected'))
  .catch((err) => console.error('MongoDB connection error:', err));
