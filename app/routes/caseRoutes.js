const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createCase, getCases } = require('../controllers/caseController');

router.post('/', auth, createCase);
router.get('/', auth, getCases);

module.exports = router;