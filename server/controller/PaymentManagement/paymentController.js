require('dotenv').config();
const mongoose = require('mongoose');

const payment = require('../../models/PaymentManagement/paymentModel');

//Get payment details by paymentId
async function getPayment(req, res) {
    try {
        console.log('Payment ID:', req.params.paymentId);
        const payment = await payment.findOne({ paymentID: req.params.paymentID });
        if (!payment) {
            return res.status(404).json({ error: 'payment not found' });
        }
        res.status(200).json(payment);
    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function getPaymentDetails(req, res) {
    try {
        const { UserID, paymentID } = req.params;

        // Construct the query
        const query = { $and: [{UserID: UserID}, {paymentID: paymentID}] };
         
        const payment = await payment.findOne(query);

        if (!payment) {
            return res.status(404).json({ error: 'payment not found' });
        }
        
        res.status(200).json(payment);
    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });

    }
}

//Add new payment to the database - create
async function addPayment(req, res) {
    try {
        const{
            userId,
            paymentID,
            packageID,
            Date,
            InvoiceNumber,
            Amount,
            Advance_or_Full,
            PaymentMethod

        } = req.body;

        // Create a new payment document
        const newPayment = new payment({

            userId,
            paymentID,
            packageID,
            Date,
            InvoiceNumber,
            Amount,
            Advance_or_Full,
            PaymentMethod
        })
        // Save the new payment to the database
        await newPayment.save();
        res.status(201).json({ message: 'Payment created successfully', payment: newPayment });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}





// Delete payments by paymentId - Delete
async function deletepaymentById(req, res) {
    try {
        const { paymentID } = req.params;

        // Find the payments by paymentId and delete it
        const deletedPayment = await payment.findOneAndDelete({ paymentID });

        if (!deletedPayment) {
            return res.status(404).json({ error: 'Payment not found' });
        }

        res.status(200).json({ message: 'Payment deleted successfully', deletedPayment });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


module.exports = {
    getPayment,
    getPaymentDetails,
    deletepaymentById,
    addPayment,
   
    

}