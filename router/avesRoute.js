const avesController = require('../controller/avesController');
const express = require('express');
const router = express.Router();

router.get('/aves', avesController.traerAves);
router.post('/aves', avesController.createAve);
module.exports = router;
