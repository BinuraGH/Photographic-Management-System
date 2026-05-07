require('dotenv').config();

const mongoose = require('mongoose');

//Import required models
const Photo = require('../../models/EventManagement/photoAlbumModel');
const Event = require('../../models/EventReservationManagement/reservationModel');
const Staff = require('../../models/UserManagement/staffUsersModel');
const User = require('../../models/UserManagement/registeredUsersModel');
//No need to use this (containerClient)
const { containerClient } = require('../../azureConfig/azureConfig');

//Get staff name 
async function getStaffName(req,res){
    try{
        console.log('Staff Id: ', req.params.staffId);
        
        const photo = await Photo.findOne({staffId: req.params.staffId});
        if(!photo){
            return res.status(404).json({error: 'Photo with this staffId is not found'});
 
        }

        const staff = await Staff.findOne({staffId: req.params.staffId});
        if(!staff){
            return res.status(404).json({error: 'Staff not found for this staffId'});
        }
        if (photo.staffId === staff.staffId) {
            return res.json({ empName: staff.empName});
        } else {
            return res.status(404).json({ error: 'Staff ID in photo does not match staff ID in staff' });
        }
    }catch(error){
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Get user name 
async function getUserName(req,res){
    try{
        console.log('User Id: ', req.params.userId);
        
        const photo = await Photo.findOne({userId: req.params.userId});
        if(!photo){
            return res.status(404).json({error: 'Photo with this userId is not found'});
        }

        const user = await User.findOne({userId: req.params.userId});
        if(!user){
            return res.status(404).json({error: 'User not found for this staffId'});
        }
        if (photo.userId === user.userId) {
            return res.json({ username: user.username});
        } else {
            return res.status(404).json({ error: 'User ID in photo does not match user ID in user' });
        }
    }catch(error){
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Get event name and event type by event id
async function getEventDetailsById(req, res){
    try {
        console.log('Event Id: ', req.params.eventId);

        // Find the photo with the given eventId
        const photo = await Photo.findOne({ eventId: req.params.eventId });
        if (!photo) {
            return res.status(404).json({ error: 'Photo with this eventId not found' });
        }

        // Find the corresponding reservation using the eventId
        const reservation = await Event.findOne({ reservationId: photo.eventId });
        if (!reservation) {
            return res.status(404).json({ error: 'Reservation not found for this eventId' });
        }

        // If both eventId and reservationId match, return the eventName and eventType
        if (photo.eventId === reservation.reservationId) {
            return res.json({
                 eventName: reservation.eventName,
                 eventType: reservation.eventType
                });
        } else {
            return res.status(404).json({ error: 'Event ID does not match Reservation ID' });
        }
    } catch(error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Get event name and event type by event id
// async function getEventDetailsStaffView(req, res){
//     try {
//         console.log('Event Id: ', req.params.eventId);

//         // Find the photo with the given eventId
//         const photo = await Photo.findOne({ eventId: req.params.eventId });
//         if (!photo) {
//             return res.status(404).json({ error: 'Photo with this eventId not found' });
//         }

//         // Find the corresponding reservation using the eventId
//         const reservation = await Event.findOne({ reservationId: photo.eventId });
//         if (!reservation) {
//             return res.status(404).json({ error: 'Reservation not found for this eventId' });
//         }

//         // If both eventId and reservationId match, return the eventName and eventType
//         if (photo.eventId === reservation.reservationId) {
//             return res.json({
//                  customer_name: reservation.customer_name,
//                  eventName: reservation.eventName,
//                  eventType: reservation.eventType,
//                  eventLocation: reservation.eventLocation,
//                  eventDate: reservation.eventDate,
//                  startTime: reservation.startTime,
//                  photographer: reservation.photographer
//                 });
//         } else {
//             return res.status(404).json({ error: 'Event ID does not match Reservation ID' });
//         }
//     } catch(error) {
//         console.error('Error:', error);
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// }

// Function to get event details for staff view with additional user details
async function getEventDetailsStaffView(req, res) {
    try {
        console.log('Event Id: ', req.params.eventId);

        // Find the photo with the given eventId
        const photo = await Photo.findOne({ eventId: req.params.eventId });
        if (!photo) {
            return res.status(404).json({ error: 'Photo with this eventId not found' });
        }

        // Find the corresponding reservation using the eventId
        const reservation = await Event.findOne({ reservationId: photo.eventId });
        if (!reservation) {
            return res.status(404).json({ error: 'Reservation not found for this eventId' });
        }

        // Fetch user details for the given userId
        const user = await User.findOne({ userId: reservation.userId });
        const userName = user ? user.username : 'Unknown User';

        // If both eventId and reservationId match, return the eventName, eventType, and user details
        if (photo.eventId === reservation.reservationId) {
            return res.json({
                eventName: reservation.eventName,
                eventType: reservation.eventType,
                eventLocation: reservation.eventLocation,
                eventDate: reservation.eventDate,
                startTime: reservation.startTime,
                // photographer: reservation.photographer,
                userName: userName
            });
        } else {
            return res.status(404).json({ error: 'Event ID does not match Reservation ID' });
        }
    } catch(error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


//Get albumPhotos by photoAlbumId - Read
async function getAlbumImage(req, res) {
    try {
        console.log('Album ID:', req.params.photoAlbumId);
        const photo = await Photo.findOne({ photoAlbumId: req.params.photoAlbumId });
        if (!photo) {
            return res.status(404).json({ error: 'Photo not found' });
        }
        res.status(200).json(photo);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Get all the details of photoalbums - Read
async function getAlbumPhotoDetails(req, res) {
    try {
        const { photoAlbumId, userId, eventId, staffId} = req.params;

        const query = {
            photoAlbumId,
            userId,
            eventId,
            staffId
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

//Update the details of photoAlbum - Update
async function updateAlbumPhotoDetails(req, res) {
    try {
        const { photoAlbumId, userId, eventId, staffId } = req.params;
        const { albumURL: newAlbumURLs } = req.body; 

        const query = {
            photoAlbumId,
            userId,
            eventId,
            staffId
        };

        const photos = await Photo.find(query);

        if (!photos || photos.length === 0) {
            return res.status(404).json({ error: 'Photo albums not found' });
        }

        for (const photo of photos) {
            photo.albumURL.push(...newAlbumURLs);
            await photo.save();
        }

        res.status(200).json({ message: 'Album URLs added successfully to photos', photos });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Comment
//Add new documents to the DB - Create
async function addPhotoAlbums(req, res) {
    try {
        const { photoAlbumId, userId, eventId, staffId } = req.body; // Extract from req.body instead of req.params
        const { albumURL } = req.body;


        
        const newPhoto = new Photo({
            photoAlbumId,
            userId,
            eventId,
            staffId,
            albumURL: albumURL 
        });

        // Save the new photo document to the database
        await newPhoto.save();

        res.status(201).json({ message: 'New photo album added successfully', photo: newPhoto });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// Delete photo album by photoAlbumId - Delete
async function deleteAlbumByPhotoAlbumId(req, res) {
    try {
        const { photoAlbumId } = req.params;

        // Find the photo album by photoAlbumId and delete it
        const deletedAlbum = await Photo.findOneAndDelete({ photoAlbumId });

        if (!deletedAlbum) {
            return res.status(404).json({ error: 'Photo album not found' });
        }

        res.status(200).json({ message: 'Photo album deleted successfully', deletedAlbum });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// Function to search events by type
async function searchEventsByType(req, res) {
    try {
        const { eventType } = req.query; 

        // Check if eventType is provided in the request
        if (!eventType) {
            return res.status(400).json({ error: 'EventType parameter is required' });
        }

        // Ensure eventType is a string and escape special characters
        const regexPattern = new RegExp(eventType.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');

        // Search events by eventType
        const events = await Event.find({ eventType: regexPattern });

        if (events.length === 0) {
            return res.status(404).json({ error: 'No events found for the given type' });
        }

        // Return the found events
        res.status(200).json(events);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// Function to get all details in the album table for admin view
// async function getAll(req, res) {
//     try {
//         // Fetch all documents from the photoalbums collection
//         const albums = await Photo.find({});

//         // Check if any albums are found
//         if (albums.length === 0) {
//             return res.status(404).json({ error: 'No photo albums found' });
//         }

//         // Return the found albums
//         res.status(200).json(albums);
//     } catch (error) {
//         console.error('Error:', error);
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// }

// Function to get all details in the album table for admin view with additional details from other schemas
async function getAll(req, res) {
    try {
        // Fetch all documents from the photoalbums collection
        const albums = await Photo.find({});

        // Check if any albums are found
        if (albums.length === 0) {
            return res.status(404).json({ error: 'No photo albums found' });
        }

        // Array to store modified albums with additional details
        const modifiedAlbums = [];

        // Iterate through each album and fetch additional details
        for (const album of albums) {
            // Fetch user name for the given userId
            const user = await User.findOne({ userId: album.userId });
            const userName = user ? user.username : 'Unknown User';

            // Fetch staff name for the given staffId
            const staff = await Staff.findOne({ staffId: album.staffId });
            const staffName = staff ? staff.empName : 'Unknown Staff';

            // Fetch event details for the given eventId
            const event = await Event.findOne({ reservationId: album.eventId });
            const eventName = event ? event.eventName : 'Unknown Event';
            const eventType = event ? event.eventType : 'Unknown Type';

            // Push modified album object with additional details
            modifiedAlbums.push({
                albumId: album.photoAlbumId,
                userId: album.userId,
                userName: userName,
                eventId: album.eventId,
                eventName: eventName,
                eventType: eventType,
                staffName: staffName,
                staffId: album.staffId
            });
        }

        // Return the modified albums
        res.status(200).json(modifiedAlbums);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// Function to get event details for all events associated with a user
async function getAllEvents(req, res) {
    try {
        const { userId } = req.params;

        // Find all photos associated with the given userId
        const photos = await Photo.find({ userId });

        if (!photos || photos.length === 0) {
            return res.status(404).json({ error: 'No photos found for this user' });
        }

        // Array to store event details
        const eventsDetails = [];

        // Iterate through each photo and find corresponding event details
        for (const photo of photos) {
            // Find the event corresponding to the photo
            const event = await Event.findOne({ reservationId: photo.eventId });

            if (event && event.userId === userId) {
                eventsDetails.push({
                    eventName: event.eventName,
                    eventType: event.eventType,
                    eventDate: event.eventDate
                });
            }
        }

        // Return the event details
        res.status(200).json(eventsDetails);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

module.exports = {
    getAlbumImage,
    getAlbumPhotoDetails,
    updateAlbumPhotoDetails,
    addPhotoAlbums,
    deleteAlbumByPhotoAlbumId,
    getEventDetailsById,
    getStaffName,
    searchEventsByType,
    getUserName,
    getAll,
    getEventDetailsStaffView,
    getAllEvents
};