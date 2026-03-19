const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pet = sequelize.define('Pet', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: '主人ID'
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    comment: '宠物名称'
  },
  type: {
    type: DataTypes.STRING(20),
    allowNull: false,
    comment: '宠物类型：猫/狗/其他'
  },
  breed: {
    type: DataTypes.STRING(50),
    allowNull: true,
    comment: '品种'
  },
  gender: {
    type: DataTypes.TINYINT,
    defaultValue: 0,
    comment: '0-未知 1-公 2-母'
  },
  birth_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    comment: '出生日期'
  },
  avatar: {
    type: DataTypes.STRING(500),
    allowNull: true,
    comment: '宠物头像'
  },
  weight: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true,
    comment: '体重(kg)'
  },
  color: {
    type: DataTypes.STRING(30),
    allowNull: true,
    comment: '毛色'
  },
  is_neutered: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: '是否绝育'
  },
  is_adopted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: '是否领养'
  },
  adopt_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    comment: '领养日期'
  },
  bio: {
    type: DataTypes.STRING(500),
    allowNull: true,
    comment: '宠物简介'
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1,
    comment: '0-已删除 1-正常'
  }
}, {
  tableName: 'pets',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Pet;
