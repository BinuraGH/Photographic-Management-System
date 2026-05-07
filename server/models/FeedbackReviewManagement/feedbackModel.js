const mongoose = require('mongoose')

const Schema = mongoose.Schema

const feedbackSchema = new Schema({

    FeedbackID: {
        type: String,
        required: true,
        unique: true // Ensures uniqueness of FeedbackID
    },

    EventID: {
        type: String,
        required: true
    },

    Content: {
        type: String,
        required: true
    },

    NoOfStars: {
        type: Number,
        required: true
    }

})

module.exports = mongoose.model('Feedback', feedbackSchema)

