const express = require('express');
const { body, validationResult } = require('express-validator');
const Pet = require('../models/Pet');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 获取宠物列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const pets = await Pet.findAll({
      where: {
        user_id: req.userId,
        status: 1
      },
      order: [['created_at', 'DESC']]
    });

    res.json({ pets });
  } catch (error) {
    console.error('获取宠物列表错误:', error);
    res.status(500).json({ error: '获取宠物列表失败' });
  }
});

// 获取单个宠物详情
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const pet = await Pet.findOne({
      where: {
        id: req.params.id,
        user_id: req.userId,
        status: 1
      }
    });

    if (!pet) {
      return res.status(404).json({ error: '宠物不存在' });
    }

    res.json({ pet });
  } catch (error) {
    console.error('获取宠物详情错误:', error);
    res.status(500).json({ error: '获取宠物详情失败' });
  }
});

// 创建宠物
router.post('/',
  authMiddleware,
  [
    body('name').notEmpty().withMessage('宠物名称不能为空'),
    body('type').notEmpty().withMessage('宠物类型不能为空')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        name, type, breed, gender, birth_date, avatar,
        weight, color, is_neutered, is_adopted, adopt_date, bio
      } = req.body;

      const pet = await Pet.create({
        user_id: req.userId,
        name,
        type,
        breed,
        gender,
        birth_date,
        avatar,
        weight,
        color,
        is_neutered,
        is_adopted,
        adopt_date,
        bio
      });

      res.status(201).json({
        message: '创建成功',
        pet
      });
    } catch (error) {
      console.error('创建宠物错误:', error);
      res.status(500).json({ error: '创建失败' });
    }
  }
);

// 更新宠物
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const pet = await Pet.findOne({
      where: {
        id: req.params.id,
        user_id: req.userId
      }
    });

    if (!pet) {
      return res.status(404).json({ error: '宠物不存在' });
    }

    const {
      name, type, breed, gender, birth_date, avatar,
      weight, color, is_neutered, is_adopted, adopt_date, bio
    } = req.body;

    await pet.update({
      name: name || pet.name,
      type: type || pet.type,
      breed: breed !== undefined ? breed : pet.breed,
      gender: gender !== undefined ? gender : pet.gender,
      birth_date: birth_date !== undefined ? birth_date : pet.birth_date,
      avatar: avatar !== undefined ? avatar : pet.avatar,
      weight: weight !== undefined ? weight : pet.weight,
      color: color !== undefined ? color : pet.color,
      is_neutered: is_neutered !== undefined ? is_neutered : pet.is_neutered,
      is_adopted: is_adopted !== undefined ? is_adopted : pet.is_adopted,
      adopt_date: adopt_date !== undefined ? adopt_date : pet.adopt_date,
      bio: bio !== undefined ? bio : pet.bio
    });

    res.json({
      message: '更新成功',
      pet
    });
  } catch (error) {
    console.error('更新宠物错误:', error);
    res.status(500).json({ error: '更新失败' });
  }
});

// 删除宠物（软删除）
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const pet = await Pet.findOne({
      where: {
        id: req.params.id,
        user_id: req.userId
      }
    });

    if (!pet) {
      return res.status(404).json({ error: '宠物不存在' });
    }

    await pet.update({ status: 0 });

    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除宠物错误:', error);
    res.status(500).json({ error: '删除失败' });
  }
});

module.exports = router;
