const express = require('express');
const scheduleModel = require('../../models/CalendarScheduleManagement/scheduleModel');
const CalendarScheduleDetails = require('../../models/CalendarScheduleManagement/CalendarScheduleDetails');
const router = express.Router();

const{
    getSchedules,
    getScheduleDetails,
    getReservationDetails,
    //getTeamLeaders,
    deleteSchedule,
    updateSchedule,
    addSchedule
}=require('../../controller/CalendarScheduleManagement/scheduleController');

router.get('/schedule/:ScheduleId',getSchedules);
router.get('/schedule/:reservationId/:userId',getScheduleDetails);
router.get('/schedule/:EventId',getReservationDetails);
// router.get('/schedule/:staffId',getTeamLeaders);
router.post('/schedule/add',addSchedule);
router.delete('/schedule/:ScheduleId',deleteSchedule);
router.put('/schedule/:ScheduleId',updateSchedule)
module.exports = router;