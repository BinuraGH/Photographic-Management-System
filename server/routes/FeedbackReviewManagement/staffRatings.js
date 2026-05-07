const express = require('express')
const router = express.Router()

const {
    getAllRatings,
    getRatings,
    createRatingEntry,
    deleteRating,
    updateRating

} = require('../../controller/FeedbackReviewManagement/staffRatingController')


//GET all ratings
router.get('/staffRating/all', getAllRatings)

//GET a single rating 
router.get('/staffRating/:ratingId', getRatings)

//POST a new rating 
router.post('/staffRating/add', createRatingEntry)

//DELETE a rating
router.delete('/staffRating/:ratingId', deleteRating)

//UPDATE a rating
router.patch('/staffRating/:ratingId', updateRating)

module.exports = router