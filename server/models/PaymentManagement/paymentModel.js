const mongoose = require('mongoose');
const { Schema } = mongoose; 

// Schema for photo albums - editted photos
const PaymentSchema = new Schema({
    paymentID: {
        type: String,
        required: true
    },
    UserID: {
        type: String,
        required: true
    },
    packageId: {
        type: String,
        required: true
    },
    Date: {
        type: Date,
        required: true
    },
    InvoiceNumber: {
        type: String,
        required: true
    },

    Amount: {
        type: Number,
        required: true
    },

    Advance_or_Full: {
        type: Boolean,
        required: true
    },
    PaymentMethod: {
        type: String,
        required: true
    }

});

const Payment = mongoose.model('Payments', PaymentSchema);

module.exports = Payment;