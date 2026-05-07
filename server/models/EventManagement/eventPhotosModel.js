const mongoose = require('mongoose');
const { Schema } = mongoose; 

const photoSchema = new Schema({
    eventPhotoId: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        required: true
    },
    eventId: {
        type: String,
        required: true
    },
    imageURL: {
        type: Array,
        required: true
    }
});

const Photo = mongoose.model('eventphotos', photoSchema);

module.exports = Photo;
