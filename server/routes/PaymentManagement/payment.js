
//new
const express = require('express');
const router = express.Router();

const { 
    getPayment,
    getPaymentDetails,
    deletepaymentById,
    addPayment,

} = require('../../controller/PaymentManagement/paymentController');



// Route for uploading a package
router.get('/payment/:paymentID', getPayment);
router.get('/payment/:paymentID/:UserID', getPaymentDetails);
router.delete('/payment/:paymentID', deletepaymentById);
router.post('/payment/add', addPayment)



module.exports = router;