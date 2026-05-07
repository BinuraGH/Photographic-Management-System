const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
     getStaffName
 } = require('../../controller/EventManagement/photoAlbumsController');

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });


// Route for getting event details by eventId
router.get('/staffDetails/:staffId', getStaffName);

module.exports = router;
