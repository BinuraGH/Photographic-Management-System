require('dotenv').config();
const mongoose = require('mongoose');


const ImagePayment = require('../../models/PaymentManagement/imagepaymentModel');


//Add new imagePayment to the database - create
async function addImagePayment(req, res) {
    try {
        const{
            userId,
            paymentID,
            photoID,
            Date,
            Amount,
            PaymentMethod

        } = req.body;

        // Create a new payment document
        const newImagePayment = new newImagePayment({

            userId,
            paymentID,
            photoID,
            Date,
            Amount,
            PaymentMethod
        })


        // Save the new imagepayment to the database
        await newImagePayment.save();
        res.status(201).json({ message: 'ImagePayment created successfully', imagePayment: ImagePayment });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


module.exports = {

    addImagePayment,
}