const Attachment = require('../models/Attachment');
const multer = require('multer');
const path = require('path');

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

exports.uploadAttachment = [
  upload.single('file'),
  async (req, res) => {
    const { emailId } = req.body;
    try {
      const attachment = await Attachment.create({
        emailId,
        filename: req.file.originalname,
        filepath: req.file.path
      });
      res.json({ success: true, attachment });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
];

exports.downloadAttachment = async (req, res) => {
  const { id } = req.params;
  try {
    const attachment = await Attachment.findByPk(id);
    if (!attachment) return res.status(404).json({ error: 'Attachment not found' });
    res.download(attachment.filepath, attachment.filename);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
