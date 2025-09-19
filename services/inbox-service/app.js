const express = require('express');
const cors = require('cors');
const inboxRoutes = require('./routes/inboxRoutes');
const sequelize = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/inbox', inboxRoutes);

sequelize.sync().then(() => {
  app.listen(5002, () => console.log('Inbox Service running on port 5002'));
});
