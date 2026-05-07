const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
     getEventDetailsById
 } = require('../../controller/EventManagement/photoAlbumsController');

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });


// Route for getting event details by eventId
router.get('/albumDetails/:eventId', getEventDetailsById);

module.exports = router;
