const express = require('express')
const router = express.Router();
const jobs = require('../controllers/jobs.controller')

router.post("/", jobs.create);
router.get("/", jobs.findAll);
module.exports = router;