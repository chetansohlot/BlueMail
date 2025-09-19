const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Attachment = sequelize.define('Attachment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  emailId: { type: DataTypes.INTEGER, allowNull: false },
  filename: { type: DataTypes.STRING, allowNull: false },
  filepath: { type: DataTypes.STRING, allowNull: false },
}, {
  tableName: 'attachments',
  timestamps: true,
});

module.exports = Attachment;
