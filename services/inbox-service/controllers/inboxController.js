const Email = require('../models/Email');

// Get all emails for a user
exports.getInbox = async (req, res) => {
  const { userEmail } = req.query;
  try {
    const emails = await Email.findAll({
      where: { receiver: userEmail },
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, emails });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mark email as read
exports.markAsRead = async (req, res) => {
  const { emailId } = req.params;
  try {
    const email = await Email.findByPk(emailId);
    if (!email) return res.status(404).json({ error: 'Email not found' });

    email.status = 'read';
    await email.save();
    res.json({ success: true, email });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
