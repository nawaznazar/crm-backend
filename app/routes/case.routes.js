const router = require('express').Router();
const { body } = require('express-validator');
const ctrl = require('../controllers/case.controller');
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
  body('customer').isMongoId(),
  body('title').isString().trim().notEmpty(),
  body('priority').optional().isIn(['low','medium','high']),
  body('status').optional().isIn(['open','in_progress','resolved','closed']),
  body('assignedTo').optional().isMongoId(),
  validate,
  ctrl.create
);

router.put('/:id', validate, ctrl.replace);
router.patch('/:id', validate, ctrl.patch);
router.delete('/:id', ctrl.remove);

module.exports = router;
