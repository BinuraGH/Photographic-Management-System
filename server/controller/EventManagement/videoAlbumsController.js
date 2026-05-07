//importing .env file which allows the application to access env variables
require('dotenv').config();

//mongoose (MongoDB object) - designed to work in an asynchronous environment. 
const mongoose =  require('mongoose');
const Video = require('../../models/EventManagement/videoAlbumModel');

//Get videoAlbum by videoAlbumId -  Read

//async function that take  a request and response as parameters, then return a JSON of the requested data from the database
async function getAlbumVideo(req, res){
    //try block to ctach the errors
    try{
        //Print the photoAlbumId from the request parameters to the console
        console.log('Video Album ID: ', req.params.videoAlbumId);
        const video = await Video.findOne({videoAlbumId: req.params.videoAlbumId});
         // If no video is found
        if(!video){
            // Return a 404 status with an error message in JSON format
            return res.status(404).json({error: 'Video not found'});
        }
        // If a video is found, return a 200 status with the photo data in JSON format
        res.status(200).json(video);
    }catch(error){
         // Log the error to the console
        console.error('Error: ', error);
        // Return a 500 status with an error message in JSON format
        res.status(500).json({error: 'Internal server error'});
    }
}

//async function that take  a request and response as parameters, then return a JSON of the requested data from the database
async function getVideoDetails(req, res){
    //try block to ctach the errors
    try{
        //Destructing the paramaeteres from the request
        const{videoAlbumId, userId, eventId, staffId} = req.params;

        //Creating a query object with the parameters
        const query = {
            videoAlbumId,
            userId,
            eventId,
            staffId
        };

        //Finding  the video in the database based on the query
        const video = await Video.findOne(query);

        //If video is not found, return a 404 status with an error message in JSON format
        if(!video){
            return res.status(404).json({error: 'Video not found'});
        }

        // If video is found, return it with a 200 status in JSON format
        res.status(200).json(video);

    }catch(error){
        // If an error occurs, log it and return a 500 status with an error message in JSON format
        console.error('Error:', error);
        res.status(500).json({error: 'Internal Server Error'});
    }
}

//Update the details of photoAlbum - Update
async function updateAlbumVideoetails(req, res) {
    try {
        const { videoAlbumId, userId, eventId, staffId } = req.params;
        const { albumURL: newAlbumURLs } = req.body; 

        const query = {
            videoAlbumId,
            userId,
            eventId,
            staffId
        };

        const videos = await Video.find(query);

        if (!videos || videos.length === 0) {
            return res.status(404).json({ error: 'Video albums not found' });
        }

        for (const video of videos) {
            video.albumURL.push(...newAlbumURLs);
            await video.save();
        }

        res.status(200).json({ message: 'Album URLs added successfully to videos', videos });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Add new documents to the DB - Create
async function addVideoAlbums(req, res) {
    try {
        // Extract the required fields from the request body
        const { videoAlbumId, userId, eventId, staffId, albumURL } = req.body;

        // Check if any of the required fields are missing
        if (!videoAlbumId || !userId || !eventId || !staffId || !albumURL) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Create a new Video document
        const newVideo = new Video({
            videoAlbumId,
            userId,
            eventId,
            staffId,
            albumURL: albumURL // Assign the albumURL array from the request directly
        });

        // Save the new Video document to the database
        await newVideo.save();

        // Respond with success message and the new Video document
        res.status(201).json({ message: 'New video album added successfully', video: newVideo });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


// Delete photo album by photoAlbumId - Delete
async function deleteAlbumByVideoAlbumId(req, res) {
    try {
        const { videoAlbumId } = req.params;

        // Find the video album by videoAlbumId and delete it
        const deletedAlbum = await Photo.findOneAndDelete({ videoAlbumId });

        if (!deletedAlbum) {
            return res.status(404).json({ error: 'Video album not found' });
        }

        res.status(200).json({ message: 'Video album deleted successfully', deletedAlbum });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


module.exports = {
    getAlbumVideo,
    getVideoDetails,
    updateAlbumVideoetails,
    addVideoAlbums,
    deleteAlbumByVideoAlbumId
};


