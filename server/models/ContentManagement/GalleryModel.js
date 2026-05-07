const mongoose = require('mongoose');
const { Schema } = mongoose; 

// Schema for photo albums - editted photos
const GallerySchema = new Schema({
    imageId: {
        type: String,
        required: true
    }, 
    staffId: {
        type: String,
        required: true
    },
    
    imageURL: {
        type: [String],
        required: true
    },
    imageCategory: {
        type: String,
        required: true
    },
    ImageLocation: {
        type: String,
        required: true
    },

    ImageCustomer: {
        type: String,
        required: true
    },
});

module.exports = mongoose.model('images', GallerySchema);

