const mongoose = require('mongoose')

const Schema = mongoose.Schema

const staffRatingSchema = new Schema({

    RatingID: {
        type: String,
        required: true,
        unique: true // Ensures uniqueness of RatingID
    },

    UserID: {
        type: String,
        required: true
    },

    StaffID: {
        type: String,
        required: true
    },
    
    JobTitle: {
        type: String,
        required: true
    },

    NoOfStars: {
        type: Number,
        required: true
    }

})

module.exports = mongoose.model('StaffRating', staffRatingSchema)

