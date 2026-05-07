//new
const express = require('express');
const router = express.Router();

const { 
    
    addImagePayment,
    

} = require('../../controller/PaymentManagement/imagePaymentController');


// Route for uploading a image payment
router.post('/imagePayment/add', addImagePayment)



module.exports = router;