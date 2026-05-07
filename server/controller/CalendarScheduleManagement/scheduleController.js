require ('dotenv').config();

const mongoose = require('mongoose');
const Schedule = require('../../models/CalendarScheduleManagement/scheduleModel');
const CalendarSchedule = require('../../models/CalendarScheduleManagement/CalendarScheduleDetails');
const Reservation = require('../../models/EventReservationManagement/reservationModel');
const Staff = require('../../models/UserManagement/staffUsersModel');


//No need to use this (containerClient)
const { containerClient } = require('../../azureConfig/azureConfig');

//get schedule  by scheduleId
 async function getSchedules(req, res){
     try
    {
        console.log('Schedule ID:' , req.params.ScheduleId);
         const schedule = await CalendarSchedule.findOne({ ScheduleId: req.params.ScheduleId });
        if(!schedule){
           return res.status(404).json({ error: 'Schedule not found'});
         }
        res.status(200).json(schedule);
    }catch (error){
            console.error('Error:', error);
             res.status(500).json({ error: 'Error getting schedule' });
     }   
  }

 
//get schedule details by scheduleId
 async function getScheduleDetails(req, res){
    try{
        const {reservationId,userId} = req.params;

        //constuct the query
     const query = {
        reservationId,
        userId,
     };

     const schedule = await Reservation.findOne(query);
     if(!schedule){
         return res.status(404).json({ error: 'Schedule not found'});
     }
     res.status(200).json(schedule);
     }catch (error){
            console.error('Error:', error);
            res.status(500).json({ error: 'Error getting schedule' });
    }   
 }



//Get event Details by event id
async function getReservationDetails(req, res){
    try {
        console.log('Event Id: ', req.params.EventId);

        // Find the schedule with the given eventId
        const schedule = await CalendarSchedule.findOne({ EventId: req.params.EventId });
        if (!schedule) {
            return res.status(404).json({ error: 'Event with this eventId not found' });
       }

       // Find the corresponding reservation using the userId
        const reservation = await Reservation.findOne({ reservationId: schedule.UserID });
        if (!reservation) {
            return res.status(404).json({ error: 'Reservation not found for this eventId' });
        }

       // If both eventId and reservationId match, return the eventName and eventType
        if (schedule.UserID == reservation.userId) {
            return res.json({
                 userId: reservation.userId,
                 customer_name: reservation.customer_name,
                 eventName: reservation.eventName,
                  eventType: reservation.eventType,
                  eventLocation: reservation.eventLocation,
                 eventDate: reservation.eventDate,
                 startTime: reservation.startTime,
                 Duration: reservation.duration,
                photographer: reservation.photographer,
                 specialRequest: reservation.specialRequest,
                });
        } else {
            return res.status(404).json({ error: 'UserIDs not matching' });
        }
   } catch(error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

//Add new Schedule to the database - create
async function addSchedule(req, res) {
    try {
        const{  ScheduleId,
            EventId,
            UserID,
            Customer_name,
            EventName,
            eventType,
            EventDate,
            startTime,
            duration,
            EventLocation,
            Photographer,
            SpecialRequest} = req.body;

        // Create a new reservation document
        const newschedule = new CalendarSchedule({
            ScheduleId,
            EventId,
            UserID,
            Customer_name,
            EventName,
            eventType,
            EventDate,
            startTime,
            duration,
            EventLocation,
            Photographer,
            SpecialRequest
        })
        // Save the new reservation to the database
        await newschedule.save();
        res.status(201).json({ message: 'Reservation created successfully', CalSchedule: newschedule });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}



//Delete Schedule 
async function deleteSchedule(req, res) {
    try {
        const { ScheduleId } = req.params;

        // Find schedule by ID and delete it
        const deletedSchedule = await CalendarSchedule.findOneAndDelete(ScheduleId);

        if (!deletedSchedule) {
            return res.status(404).json({ error: 'Schedule not found' });
        }

        res.status(200).json({ message: 'Schedule deleted successfully', deletedSchedule });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


//Update Schedule

async function updateSchedule(req, res) {
    try {
        const { ScheduleId } = req.params;
        const {EventId,
            UserID,
            Customer_name,
            EventName,
            eventType,
            EventDate,
            startTime,
            duration,
            EventLocation,
            Photographer,
            SpecialRequest} = req.body;

            const query = {EventId,UserID,Customer_name,EventName,eventType,EventDate,startTime,duration,EventLocation,
                Photographer,SpecialRequest};
    
        // Find schedule by ID and update it
        const updatedSchedule = await CalendarSchedule.findOneAndUpdate(query);

        if (!updatedSchedule) {
            return res.status(404).json({ error: 'Schedule not found' });
        }

        res.status(200).json({ message: 'Schedule updated successfully', updatedSchedule });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


module.exports = {
    getSchedules,
    getScheduleDetails,
    getReservationDetails,
    //getTeamLeaders,
    deleteSchedule,
    updateSchedule,
    addSchedule
   
};