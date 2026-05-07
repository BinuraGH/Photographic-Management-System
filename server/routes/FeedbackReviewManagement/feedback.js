const express = require('express')
const router = express.Router();

const {
    createFeedback,
    getAllFeedback,
    getFeedback,
    deleteFeedback,
    updateFeedback

} = require('../../controller/FeedbackReviewManagement/feedbackController')


//GET all feedback
router.get('/feedback/all', getAllFeedback)

//GET a single feedback 
router.get('/feedback/:feedbackId', getFeedback)

//POST a new feedback 
router.post('/feedback/add', createFeedback)

//DELETE a feedback
router.delete('/feedback/:feedbackId', deleteFeedback)

//UPDATE a feedback
router.patch('/feedback/:feedbackId', updateFeedback)

module.exports = router