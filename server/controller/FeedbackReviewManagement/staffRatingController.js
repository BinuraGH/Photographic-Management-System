require('dotenv').config();
const StaffRating = require('../../models/FeedbackReviewManagement/staffRatingModel')
const mongoose = require('mongoose')

//get all staff members' rating
const getAllRatings = async (req, res) => {
    const staffRating = await StaffRating.find({}).sort({createdAt: -1})

    res.status(200).json(staffRating)
}

//get a single staff member's rating
const getRatings = async (req, res) => {
    const {ratingId} = req.params

    try {
        const staffRating = await StaffRating.findOne({ RatingID: ratingId });
        if (!staffRating) {
            return res.status(404).json({ error: 'No such rating' });
        }
        res.status(200).json(staffRating);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }

}


//create a new rating
const createRatingEntry = async (req, res) => {
    const {RatingID, UserID, StaffID, JobTitle, NoOfStars} = req.body

    //add doc to db
    try {
      const staffRating = await StaffRating.create({RatingID, UserID, StaffID, JobTitle, NoOfStars})
      res.status(200).json(staffRating)
    } catch (error) {
      res.status(500).json({error:'Internal server error'})
    }
}

//delete a rating added by a client
const deleteRating = async (req, res) => {
    const {ratingId} = req.params

    try {
        const staffRating = await StaffRating.findOneAndDelete({ RatingID: ratingId });
        if (!staffRating) {
            return res.status(404).json({ error: 'No such rating' });
        }
        res.status(200).json(staffRating);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}

//update a rating added
const updateRating = async (req, res) => {
    const { ratingId } = req.params

    try {
        const staffRating = await StaffRating.findOneAndUpdate({ RatingID: ratingId }, req.body, { new: true });
        if (!staffRating) {
            return res.status(404).json({ error: 'No such rating' });
        }
        res.status(200).json(staffRating);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }

}


module.exports = {
    getAllRatings,
    getRatings,
    createRatingEntry,
    deleteRating,
    updateRating
}