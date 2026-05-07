const express = require('express');
const router = express.Router();
const multer = require('multer');
const { 
    getAlbumImage,
    getAlbumPhotoDetails,
    updateAlbumPhotoDetails,
    addPhotoAlbums,
    deleteAlbumByPhotoAlbumId
} = require('../../controller/EventManagement/photoAlbumsController');

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get('/albumPhotos/:photoAlbumId', getAlbumImage);
router.get('/albumPhotos/:photoAlbumId/:userId/:eventId/:staffId', getAlbumPhotoDetails);
router.put('/albumPhotos/:photoAlbumId/:userId/:eventId/:staffId', updateAlbumPhotoDetails);
router.post('/albumPhotos/add', addPhotoAlbums)
router.delete('/albumPhotos/:photoAlbumId', deleteAlbumByPhotoAlbumId);


module.exports = router;