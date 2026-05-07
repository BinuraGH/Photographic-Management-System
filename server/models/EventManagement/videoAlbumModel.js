const mongoose = require('mongoose');
const { Schema } = mongoose; 

// Schema for video albums - editted videos
const videoAlbumSchema = new Schema({
    videoAlbumId: {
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

const VideoAlbum = mongoose.model('videoalbums', videoAlbumSchema);

module.exports = VideoAlbum;

