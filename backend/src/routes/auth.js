const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 生成 JWT Token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

// 用户注册
router.post('/register',
  [
    body('phone').isMobilePhone('zh-CN').withMessage('请输入有效的手机号'),
    body('password').isLength({ min: 6 }).withMessage('密码至少6位'),
    body('nickname').notEmpty().withMessage('昵称不能为空')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { phone, password, nickname, avatar } = req.body;

      // 检查手机号是否已注册
      const existingUser = await User.findOne({ where: { phone } });
      if (existingUser) {
        return res.status(400).json({ error: '该手机号已注册' });
      }

      // 创建用户
      const user = await User.create({
        phone,
        password,
        nickname,
        avatar
      });

      const token = generateToken(user.id);

      res.status(201).json({
        message: '注册成功',
        token,
        user: {
          id: user.id,
          phone: user.phone,
          nickname: user.nickname,
          avatar: user.avatar
        }
      });
    } catch (error) {
      console.error('注册错误:', error);
      res.status(500).json({ error: '注册失败' });
    }
  }
);

// 用户登录
router.post('/login',
  [
    body('phone').isMobilePhone('zh-CN').withMessage('请输入有效的手机号'),
    body('password').notEmpty().withMessage('请输入密码')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { phone, password } = req.body;

      // 查找用户
      const user = await User.findOne({ where: { phone } });
      if (!user) {
        return res.status(401).json({ error: '用户不存在' });
      }

      // 验证密码
      const isValidPassword = await user.validatePassword(password);
      if (!isValidPassword) {
        return res.status(401).json({ error: '密码错误' });
      }

      if (user.status !== 1) {
        return res.status(403).json({ error: '账号已被禁用' });
      }

      const token = generateToken(user.id);

      res.json({
        message: '登录成功',
        token,
        user: {
          id: user.id,
          phone: user.phone,
          nickname: user.nickname,
          avatar: user.avatar,
          gender: user.gender,
          bio: user.bio
        }
      });
    } catch (error) {
      console.error('登录错误:', error);
      res.status(500).json({ error: '登录失败' });
    }
  }
);

// 微信登录
router.post('/wechat-login', async (req, res) => {
  try {
    const { code, nickname, avatar } = req.body;

    if (!code) {
      return res.status(400).json({ error: '缺少微信登录code' });
    }

    // TODO: 调用微信 API 获取 openid
    // const { openid } = await getWechatOpenid(code);

    // 暂时用 code 模拟 openid
    const openid = `wx_${code}`;

    // 查找或创建用户
    let user = await User.findOne({ where: { openid } });
    if (!user) {
      user = await User.create({
        openid,
        nickname: nickname || '微信用户',
        avatar
      });
    }

    const token = generateToken(user.id);

    res.json({
      message: '登录成功',
      token,
      user: {
        id: user.id,
        nickname: user.nickname,
        avatar: user.avatar,
        gender: user.gender,
        bio: user.bio
      }
    });
  } catch (error) {
    console.error('微信登录错误:', error);
    res.status(500).json({ error: '登录失败' });
  }
});

// 获取用户信息
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    res.json({
      user: {
        id: req.user.id,
        phone: req.user.phone,
        nickname: req.user.nickname,
        avatar: req.user.avatar,
        gender: req.user.gender,
        bio: req.user.bio
      }
    });
  } catch (error) {
    console.error('获取用户信息错误:', error);
    res.status(500).json({ error: '获取用户信息失败' });
  }
});

// 更新用户信息
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { nickname, avatar, gender, bio } = req.body;

    await req.user.update({
      nickname: nickname || req.user.nickname,
      avatar: avatar || req.user.avatar,
      gender: gender !== undefined ? gender : req.user.gender,
      bio: bio !== undefined ? bio : req.user.bio
    });

    res.json({
      message: '更新成功',
      user: {
        id: req.user.id,
        nickname: req.user.nickname,
        avatar: req.user.avatar,
        gender: req.user.gender,
        bio: req.user.bio
      }
    });
  } catch (error) {
    console.error('更新用户信息错误:', error);
    res.status(500).json({ error: '更新失败' });
  }
});

module.exports = router;
