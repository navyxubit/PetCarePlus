const express = require('express');
const { body, validationResult } = require('express-validator');
const HealthRecord = require('../models/HealthRecord');
const GrowthRecord = require('../models/GrowthRecord');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// ========== 健康档案 ==========

// 获取健康记录列表
router.get('/records/:petId', authMiddleware, async (req, res) => {
  try {
    const { type } = req.query;
    const where = { pet_id: req.params.petId };

    if (type) {
      where.type = type;
    }

    const records = await HealthRecord.findAll({
      where,
      order: [['record_date', 'DESC']]
    });

    res.json({ records });
  } catch (error) {
    console.error('获取健康记录错误:', error);
    res.status(500).json({ error: '获取健康记录失败' });
  }
});

// 创建健康记录
router.post('/records',
  authMiddleware,
  [
    body('pet_id').isInt().withMessage('宠物ID无效'),
    body('type').isIn(['vaccine', 'deworm', 'checkup', 'illness', 'other']).withMessage('类型无效'),
    body('title').notEmpty().withMessage('标题不能为空'),
    body('record_date').isDate().withMessage('日期无效')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const record = await HealthRecord.create(req.body);

      res.status(201).json({
        message: '创建成功',
        record
      });
    } catch (error) {
      console.error('创建健康记录错误:', error);
      res.status(500).json({ error: '创建失败' });
    }
  }
);

// ========== 成长记录 ==========

// 获取成长记录列表
router.get('/growth/:petId', authMiddleware, async (req, res) => {
  try {
    const records = await GrowthRecord.findAll({
      where: { pet_id: req.params.petId },
      order: [['record_date', 'DESC']]
    });

    res.json({ records });
  } catch (error) {
    console.error('获取成长记录错误:', error);
    res.status(500).json({ error: '获取成长记录失败' });
  }
});

// 创建成长记录
router.post('/growth',
  authMiddleware,
  [
    body('pet_id').isInt().withMessage('宠物ID无效'),
    body('content').notEmpty().withMessage('内容不能为空'),
    body('record_date').isDate().withMessage('日期无效')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const record = await GrowthRecord.create({
        ...req.body,
        user_id: req.userId
      });

      res.status(201).json({
        message: '创建成功',
        record
      });
    } catch (error) {
      console.error('创建成长记录错误:', error);
      res.status(500).json({ error: '创建失败' });
    }
  }
);

module.exports = router;
