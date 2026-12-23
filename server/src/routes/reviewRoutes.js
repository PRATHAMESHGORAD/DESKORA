const express = require('express');
const {addReview}= require('../controllers/reviewController')
const {Protect} = require('../middleware/authmiddleware')

const router = express.Router();

router.use(Protect)

router.post("/:id/review",addReview)

module.exports = router;