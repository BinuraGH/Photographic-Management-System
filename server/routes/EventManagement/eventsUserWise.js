const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getAllEvents } = require('../../controller/EventManagement/photoAlbumsController');

// Define a route for searching events by type
router.get('/events/userEvents/:userId', getAllEvents);

module.exports = router;
