require('dotenv').config();
const mongoose = require('mongoose');

const Reservation = require('../../models/EventReservationManagement/reservationModel');

//Get reservation by reservationId
async function getReservation(req, res) {
    try {
        console.log('Reservation ID:', req.params.reservationId);
        const reservation = await Reservation.findOne({ reservationId: req.params.reservationId });
        if (!reservation) {
            return res.status(404).json({ error: 'Reservation not found' });
        }
        res.status(200).json(reservation);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function getReservationDetails(req, res) {
    try {
        const { userId, reservationId} = req.params;

        // Construct the query
        const query = {
            userId,
            reservationId,
        };

        const reservation = await Reservation.findOne(query);

        if (!reservation) {
            return res.status(404).json({ error: 'Reservation not found' });
        }
        
        res.status(200).json(reservation);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Update the details of reservation form - Update
async function updateReservationDetails(req,res){
    try {
        const { userId, reservationId} = req.params;
        const { 
            customer_name,
            address,
            contactNo1,
            contactNo2,
            email,
            eventType,
            eventName,
            eventLocation,
            eventDate,
            startTime,
            duration,
            guestCount,
            photographer,
            specialRequest } = req.body;
        // Construct the query
        const query = {
            userId,
            reservationId,
            customer_name,
            address,
            contactNo1,
            contactNo2,
            email,
            eventType,
            eventName,
            eventLocation,
            eventDate,
            startTime,
            duration,
            guestCount,
            photographer,
            specialRequest
    };

    // const reservation = await Reservation.find(query);
    const reservation = await Reservation.findOneAndUpdate(query);
    if (!reservation) {
        return res.status(404).json({ error: 'Reservation not found' });
    }
    res.status(200).json({ message: 'Reservation details updated successfully', reservation });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    
}

//Add new reservation to the database - create
async function addReservation(req, res) {
    try {
        const{
            userId,
            reservationId,
            customer_name,
            address,
            contactNo1,
            contactNo2,
            email,
            eventType,
            eventName,
            eventLocation,
            eventDate,
            startTime,
            duration,
            guestCount,
            photographer,
            specialRequest} = req.body;

        // Create a new reservation document
        const newReservation = new Reservation({
            userId,
            reservationId,
            customer_name,
            address,
            contactNo1,
            contactNo2,
            email,
            eventType,
            eventName,
            eventLocation,
            eventDate,
            startTime,
            duration,
            guestCount,
            photographer,
            specialRequest
        })
        // Save the new reservation to the database
        await newReservation.save();
        res.status(201).json({ message: 'Reservation created successfully', reservation: newReservation });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// Delete reservations by reservationId - Delete
async function deleteReservationById(req, res) {
    try {
        const { reservationId } = req.params;

        // Find the reservations by reservationId and delete it
        const deletedReservation = await Reservation.findOneAndDelete({ reservationId });

        if (!deletedReservation) {
            return res.status(404).json({ error: 'Reservation not found' });
        }

        res.status(200).json({ message: 'Reservation deleted successfully', deletedReservation });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

module.exports = {
    getReservation,
    getReservationDetails,
    updateReservationDetails,
    deleteReservationById,
    addReservation
};