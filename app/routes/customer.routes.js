const router = require('express').Router();
const { body } = require('express-validator');
const ctrl = require('../controllers/customer.controller');
const { authRequired } = require('../middleware/auth.middleware');

const validate = (req,res,next)=>{
  const { validationResult } = require('express-validator');
  const result = validationResult(req);
  if (!result.isEmpty()) return res.status(400).json({ errors: result.array() });
  next();
};

router.use(authRequired);

router.get('/', ctrl.list);
router.get('/:id', ctrl.getOne);

router.post('/',
  body('name').isString().trim().notEmpty(),
  body('contactInfo.email').optional().isEmail(),
  body('status').optional().isIn(['prospect','active','inactive']),
  validate,
  ctrl.create
);

router.put('/:id', validate, ctrl.replace);
router.patch('/:id', validate, ctrl.patch);
router.delete('/:id', ctrl.remove);

module.exports = router;
