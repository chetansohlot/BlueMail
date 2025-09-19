const express = require('express');
const cors = require('cors');
const adminRoutes = require('./routes/adminRoutes');
const sequelize = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/admin', adminRoutes);

sequelize.sync().then(() => {
  app.listen(5005, () => console.log('Admin Service running on port 5005'));
});
