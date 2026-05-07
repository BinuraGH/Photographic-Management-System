//new
require('dotenv').config();

const mongoose = require('mongoose');
const Photo = require('../../models/EventManagement/eventPhotosModel');
const { containerClient } = require('../../azureConfig/azureConfig');


//Get eventPhoto by eventPhotoId
async function getImage(req, res) {
    try {
        console.log('Photo ID:', req.params.eventPhotoId);
        const photo = await Photo.findOne({ eventPhotoId: req.params.eventPhotoId });
        if (!photo) {
            return res.status(404).json({ error: 'Photo not found' });
        }
        res.status(200).json(photo);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function getPhotoDetails(req, res) {
    try {
        const { userId, eventPhotoId, eventId } = req.params;

        // Construct the query
        const query = {
            userId,
            eventPhotoId,
            eventId
        };

        
        const photo = await Photo.findOne(query);

        if (!photo) {
            return res.status(404).json({ error: 'Photo not found' });
        }
        
        res.status(200).json(photo);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


module.exports = {
    getImage,
    getPhotoDetails
};
