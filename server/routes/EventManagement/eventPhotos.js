//new
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { 
    getImage,
    getPhotoDetails
} = require('../../controller/EventManagement/eventPhotosController');

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Route for uploading a photo
router.get('/eventPhotos/:eventPhotoId', getImage);
router.get('/eventPhotos/:eventPhotoId/:userId/:eventId', getPhotoDetails);


module.exports = router;
