const express = require('express');
const cors = require('cors');
const attachmentRoutes = require('./routes/attachmentRoutes');
const sequelize = require('./db');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// Ensure uploads folder exists
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

app.use('/attachments', attachmentRoutes);

sequelize.sync().then(() => {
  app.listen(5003, () => console.log('Attachment Service running on port 5003'));
});
