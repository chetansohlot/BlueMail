const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Email = sequelize.define('Email', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  sender: { type: DataTypes.STRING, allowNull: false },
  receiver: { type: DataTypes.STRING, allowNull: false },
  subject: { type: DataTypes.STRING, allowNull: false },
  body: { type: DataTypes.TEXT, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'unread' }, // unread/read
}, {
  tableName: 'emails',
  timestamps: true,
});

module.exports = Email;
