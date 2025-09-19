const nodemailer = require('nodemailer');
const Email = require('../models/Email');

exports.sendEmail = async (req, res) => {
  const { to, subject, body } = req.body;
  const sender = req.body.sender || 'noreply@bluecrest.com';

  if (!to || !subject || !body) {
    return res.status(400).json({ error: 'All fields required' });
  }

  try {
    // Save to DB with status 'queued'
    const email = await Email.create({ sender, receiver: to, subject, body, status: 'queued' });

    email.status = 'sent';
    await email.save();

    // Emit notification via Socket.io
    if (req.io) {
      req.io.emit(`notification:${to}`, { subject, body, sender });
    }

    res.json({ success: true, message: 'Email sent', email });

  } catch (err) {
    console.error(err);
    await Email.create({ sender, receiver: to, subject, body, status: 'failed' });

    res.status(500).json({ error: err.message });
  }
};
