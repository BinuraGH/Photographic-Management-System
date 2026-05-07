const express = require('express');
const router = express.Router();
const multer = require('multer');
const { searchEventsByType } = require('../../controller/EventManagement/photoAlbumsController');

// Define a route for searching events by type
router.get('/events/search', searchEventsByType);

module.exports = router;
