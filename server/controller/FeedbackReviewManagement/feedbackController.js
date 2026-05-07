require('dotenv').config();
const Feedback = require('../../models/FeedbackReviewManagement/feedbackModel')
const mongoose = require('mongoose')

//get all feedback
const getAllFeedback = async (req, res) => {
    const feedback = await Feedback.find({}).sort({createdAt: -1})

    res.status(200).json(feedback)
}

//get a single feedback
const getFeedback = async (req, res) => {
    const {feedbackId} = req.params

    try {
        const feedback = await Feedback.findOne({ FeedbackID: feedbackId });
        if (!feedback) {
            return res.status(404).json({ error: 'No such feedback' });
        }
        res.status(200).json(feedback);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}


//create a new feedback
const createFeedback = async (req, res) => {
    const {FeedbackID, EventID, Content, NoOfStars} = req.body

    //add doc to db
    try {
      const feedback = await Feedback.create({FeedbackID, EventID, Content, NoOfStars})
      res.status(200).json(feedback)
    } catch (error) {
      res.status(500).json({error:'Internal server error'})
    }
}

//delete a feedback
const deleteFeedback = async (req, res) => {
    const {feedbackId} = req.params

    try {
        const feedback = await Feedback.findOneAndDelete({ FeedbackID: feedbackId });
        if (!feedback) {
            return res.status(404).json({ error: 'No such feedback' });
        }
        res.status(200).json(feedback);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }

}

//update a feedback
const updateFeedback = async (req, res) => {
    const { feedbackId } = req.params

    try {
        const feedback = await Feedback.findOneAndUpdate({ FeedbackID: feedbackId }, req.body, { new: true });
        if (!feedback) {
            return res.status(404).json({ error: 'No such feedback' });
        }
        res.status(200).json(feedback);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }

}


module.exports = {
    getAllFeedback,
    getFeedback,
    createFeedback,
    deleteFeedback,
    updateFeedback
}