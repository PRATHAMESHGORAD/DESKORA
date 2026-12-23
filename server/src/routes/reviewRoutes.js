const express = require('express');
const {addReview,getProductReview,deleteReview}= require('../controllers/reviewController')
const {Protect} = require('../middleware/authmiddleware')

const router = express.Router();

router.use(Protect)

router.post("/:id/review",addReview)
router.get("/:id",getProductReview)
router.delete("/:id",deleteReview)

module.exports = router;