require('dotenv').config();
const sequelize = require('../config/database');
const User = require('../models/User');
const Pet = require('../models/Pet');
const HealthRecord = require('../models/HealthRecord');
const GrowthRecord = require('../models/GrowthRecord');

// 定义模型关联
const setupAssociations = () => {
  // User -> Pet (一对多)
  User.hasMany(Pet, { foreignKey: 'user_id', as: 'pets' });
  Pet.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

  // Pet -> HealthRecord (一对多)
  Pet.hasMany(HealthRecord, { foreignKey: 'pet_id', as: 'healthRecords' });
  HealthRecord.belongsTo(Pet, { foreignKey: 'pet_id', as: 'pet' });

  // Pet -> GrowthRecord (一对多)
  Pet.hasMany(GrowthRecord, { foreignKey: 'pet_id', as: 'growthRecords' });
  GrowthRecord.belongsTo(Pet, { foreignKey: 'pet_id', as: 'pet' });

  // User -> GrowthRecord (一对多)
  User.hasMany(GrowthRecord, { foreignKey: 'user_id', as: 'growthRecords' });
  GrowthRecord.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
};

setupAssociations();

// 同步数据库
const syncDatabase = async () => {
  try {
    console.log('🔄 开始同步数据库...');

    await sequelize.authenticate();
    console.log('✅ 数据库连接成功');

    // force: true 会删除现有表并重新创建
    // alter: true 会根据模型修改表结构
    await sequelize.sync({ alter: true });

    console.log('✅ 数据库同步完成');
    console.log('');
    console.log('已创建的数据表:');
    console.log('  - users (用户表)');
    console.log('  - pets (宠物表)');
    console.log('  - health_records (健康档案表)');
    console.log('  - growth_records (成长记录表)');

    process.exit(0);
  } catch (error) {
    console.error('❌ 数据库同步失败:', error);
    process.exit(1);
  }
};

syncDatabase();
