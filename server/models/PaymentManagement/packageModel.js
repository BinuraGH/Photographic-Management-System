const mongoose = require('mongoose');
const { Schema } = mongoose; 

// Schema for photo albums - editted photos
const PackageSchema = new Schema({
    packageID: {
        type: String,
        required: true
    },
    packageName: {
        type: String,
        required: true
    },

    packageType: {
        type: String,
        required: true

    },
    
    Description: {
        type: String,
        required: true
    },
    
    No_of_photographers: {
        type: Number,
        required: true
    },

    No_of_videographers: {
        type: Number,
        required: true
    },

    No_of_photos: {
        type: Number,
        required: true
    },

    Price: {
        type: Number,
        required: true
    },

    

});

const Package = mongoose.model('Packages', PackageSchema);

module.exports = Package;