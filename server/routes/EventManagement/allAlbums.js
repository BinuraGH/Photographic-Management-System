const express = require('express');
const router = express.Router();
const multer = require('multer');
const { 
    getAll
} = require('../../controller/EventManagement/photoAlbumsController');

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Route for deleting album
router.get('/allAlbums', getAll);

module.exports = router;
