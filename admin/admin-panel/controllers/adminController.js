const Client = require('../models/Client');
const { exec } = require('child_process');
const crypto = require('crypto');

// Create new client
exports.createClient = async (req, res) => {
  const { name, email } = req.body;
  try {
    const apiKey = crypto.randomBytes(16).toString('hex');
    const client = await Client.create({ name, email, apiKey });
    res.json({ success: true, client });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Start microservice
exports.startService = (req, res) => {
  const { serviceName } = req.body;
  exec(`cd ../services/${serviceName} && node app.js`, (error, stdout, stderr) => {
    if (error) return res.status(500).json({ error: stderr });
    res.json({ success: true, message: `${serviceName} started`, output: stdout });
  });
};

// Stop microservice (simple approach: kill by port, can enhance later)
exports.stopService = (req, res) => {
  const { port } = req.body;
  exec(`npx kill-port ${port}`, (error, stdout, stderr) => {
    if (error) return res.status(500).json({ error: stderr });
    res.json({ success: true, message: `Service on port ${port} stopped` });
  });
};
