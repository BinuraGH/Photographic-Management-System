//new
const express = require('express');
const router = express.Router();

const { 
    getPackage,
    getPackageDetails,
    deletePackageById,
    addPackage,
    updatePackage

} = require('../../controller/PaymentManagement/packageController');


// Route for uploading a package
router.get('/package/:packageID', getPackage);
router.get('/package/:packageID/:packageType', getPackageDetails);
router.put('/package/:packageID/:userID', updatePackage);
router.delete('/package/:packageID', deletePackageById);
router.post('/package/add', addPackage)



module.exports = router;