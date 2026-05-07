const mongoose = require('mongoose');
const { Schema } = mongoose; 

// Schema for photo albums - editted photos
const photoAlbumSchema = new Schema({
    photoAlbumId: {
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
    staffId: {
        type: String,
        required: true
    },

    albumURL: {
        type: Array,
        required: true
    }
});

const PhotoAlbum = mongoose.model('photoalbums', photoAlbumSchema);

module.exports = PhotoAlbum;

