const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { body, validationResult } = require('express-validator');

router.get('/', async (req, res) => {
  const { search, sort, page } = req.query;
  const query = {};
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { course: { $regex: search, $options: 'i' } }
    ];
  }

  const sortOption = sort === 'desc' ? -1 : 1;
  const pageNum = parseInt(page) || 1;
  const limit = 5;
  const skip = (pageNum - 1) * limit;

  const total = await Student.countDocuments(query);
  const students = await Student.find(query).sort({ name: sortOption }).skip(skip).limit(limit);

  res.render('index', { students, search: search || '', sort: sort || 'asc', page: pageNum, totalPages: Math.ceil(total / limit) });
});

router.get('/new', (req, res) => {
  res.render('create', { errors: [], student: {} });
});

router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('age').isInt({ min: 1 }).withMessage('Age must be a positive number'),
    body('course').notEmpty().withMessage('Course is required'),
    body('email').optional({ checkFalsy: true }).isEmail().withMessage('Invalid email')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('create', { errors: errors.array(), student: req.body });
    }

    await Student.create(req.body);
    res.redirect('/students');
  }
);


router.get('/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.render('show', { student });
});

router.get('/:id/edit', async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.render('edit', { student, errors: [] });
});


router.put(
  '/:id',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('age').isInt({ min: 1 }).withMessage('Age must be a positive number'),
    body('course').notEmpty().withMessage('Course is required'),
    body('email').optional({ checkFalsy: true }).isEmail().withMessage('Invalid email')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const student = { _id: req.params.id, ...req.body };
      return res.render('edit', { errors: errors.array(), student });
    }

    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/students');
  }
);


router.delete('/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.redirect('/students');
});

module.exports = router;
