require('dotenv').config();

const mongoose = require('mongoose');
const Image = require('../../models/ContentManagement/GalleryModel');
//No need to use this (containerClient)
const { containerClient } = require('../../azureConfig/azureConfig');

//Get images by imageId - Read
async function getImage(req, res) {
    try {
        console.log('Image ID:', req.params.imageId);
        const image = await Image.findOne({ imageId: req.params.imageId });
        if (!image) {
            return res.status(404).json({ error: 'Image not found' });
        }
        res.status(200).json({ imageURL: image.imageURL });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Get all the details of Image - Read
async function getImageDetails(req, res) {
    try {
        const { imageId, staffId} = req.params;

        const query = {
            imageId,
            staffId,
        };

        const image = await Image.findOne(query);

        if (!image) {
            return res.status(404).json({ error: 'Image not found' });
        }
        
        res.status(200).json({ image });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


//Update the details of image - Update
async function updateImageDetails(req, res) {
    try {
        const { imageId } = req.params;
        const updateData = req.body; 

        const updated = await Image.findOne({imageId});

        //Update data
        updated.imageCategory = updateData.imageCategory || updated.imageCategory;
        updated.ImageLocation = updateData.ImageLocation || updated.ImageLocation;
        updated.ImageCustomer = updateData.ImageCustomer || updated.ImageCustomer;

        //save details
        await updated.save();

        res.status(200).json({ message: 'Details updated'});
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


//Add new image details to the DB - Create
async function addImageDetails(req, res) {
    try {
        const { imageId, staffId, imageCategory, ImageLocation,ImageCustomer } = req.body; 
        const { imageURLs } = req.body;

        const newImage = new Image({
            imageId,
            imageCategory,
            ImageLocation,
            ImageCustomer,
            staffId,
            imageURL: imageURLs 
        });

        // Save the new image details to the database
        await newImage.save();

        res.status(201).json({ message: 'New image added successfully', image: newImage });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// Delete image by imageId - Delete
async function deleteImageByImageID(req, res) {
    try {
        const { imageId } = req.params;

        // Find the photo album by photoAlbumId and delete it
        const deletedImage = await Image.findOneAndDelete({ imageId });

        if (!deletedImage) {
            return res.status(404).json({ error: 'Image not found' });
        }

        res.status(200).json({ message: 'Image deleted successfully', deletedImage });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


module.exports = {
    getImage,
    getImageDetails,
    updateImageDetails,
    addImageDetails,
    deleteImageByImageID
};