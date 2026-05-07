const express = require('express');
const router = express.Router();
const multer = require('multer');
const { 
    getAlbumVideo,
    getVideoDetails,
    updateAlbumVideoetails,
    addVideoAlbums,
    deleteAlbumByVideoAlbumId
} = require('../../controller/EventManagement/videoAlbumsController');

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get('/albumVideos/:videoAlbumId', getAlbumVideo);
router.get('/albumVideo/:videoAlbumId/:userId/:eventId/:staffId', getVideoDetails);
router.put('/albumVideo/:videoAlbumId/:userId/:eventId/:staffId', updateAlbumVideoetails);
router.post('/albumVideo/add', addVideoAlbums)
router.delete('/albumVideo/:videoAlbumId', deleteAlbumByVideoAlbumId);


module.exports = router;