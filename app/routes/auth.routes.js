const router = require('express').Router();
const { body } = require('express-validator');
const auth = require('../controllers/auth.controller');

const validate = (req,res,next)=>{
  const { validationResult } = require('express-validator');
  const result = validationResult(req);
  if (!result.isEmpty()) return res.status(400).json({ errors: result.array() });
  next();
};

router.post('/register',
  body('username').isString().trim().notEmpty(),
  body('password').isString().isLength({ min: 6 }),
  body('role').optional().isIn(['admin','agent']),
  validate,
  auth.register
);

router.post('/login',
  body('username').isString().trim().notEmpty(),
  body('password').isString().notEmpty(),
  validate,
  auth.login
);

module.exports = router;
