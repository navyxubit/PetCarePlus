const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const GrowthRecord = sequelize.define('GrowthRecord', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  pet_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: '宠物ID'
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: '用户ID'
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: '记录内容'
  },
  images: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: '图片URL列表'
  },
  weight: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true,
    comment: '当时体重(kg)'
  },
  height: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true,
    comment: '当时身高(cm)'
  },
  milestone: {
    type: DataTypes.STRING(50),
    allowNull: true,
    comment: '里程碑标记'
  },
  record_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    comment: '记录日期'
  }
}, {
  tableName: 'growth_records',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = GrowthRecord;
