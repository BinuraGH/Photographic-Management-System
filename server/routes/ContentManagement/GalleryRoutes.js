const express = require('express');
const router = express.Router();
const multer = require('multer');
const { 
    getImage,
    getImageDetails,
    updateImageDetails,
    addImageDetails,
    deleteImageByImageID
} = require('../../controller/ContentManagement/GalleryController');

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Route for uploading a photo
router.get('/photos/:imageId', getImage);
router.get('/photos/:imageId/:staffId', getImageDetails);
router.put('/photos/:imageId', updateImageDetails);
router.post('/photos/add', addImageDetails);
router.delete('/photos/:imageId', deleteImageByImageID);
module.exports = router;