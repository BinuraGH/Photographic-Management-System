const mongoose = require('mongoose');
const { Schema } = mongoose; 

// Schema for photo albums - editted photos
const ImagePaymentSchema = new Schema({
    paymentID: {
        type: String,
        required: true
    },
    UserID: {
        type: String,
        required: true
    },
    photoId: {
        type: String,
        required: true
    },
    Date: {
        type: Date,
        required: true
    },
    
    Amount: {
        type: Number, 
        required: true
    },

    PaymentMethod: {
        type: String,
        required: true
    }

});

const ImagePayment = mongoose.model('ImagePayments', ImagePaymentSchema);

module.exports = ImagePayment;