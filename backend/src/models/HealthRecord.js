const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const HealthRecord = sequelize.define('HealthRecord', {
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
  type: {
    type: DataTypes.STRING(20),
    allowNull: false,
    comment: '类型：vaccine-疫苗 deworm-驱虫 checkup-体检 illness-疾病 other-其他'
  },
  title: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: '记录标题'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: '详细描述'
  },
  record_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    comment: '记录日期'
  },
  next_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    comment: '下次日期（如疫苗有效期）'
  },
  hospital: {
    type: DataTypes.STRING(100),
    allowNull: true,
    comment: '医院名称'
  },
  doctor: {
    type: DataTypes.STRING(50),
    allowNull: true,
    comment: '医生姓名'
  },
  cost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    comment: '费用'
  },
  images: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: '图片URL列表'
  },
  attachments: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: '附件列表'
  }
}, {
  tableName: 'health_records',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = HealthRecord;
