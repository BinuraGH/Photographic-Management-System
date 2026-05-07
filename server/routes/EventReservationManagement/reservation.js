//new
const express = require('express');
const router = express.Router();

const { 
    getReservation,
    getReservationDetails,
    updateReservationDetails,
    deleteReservationById,
    addReservation
} = require('../../controller/EventReservationManagement/reservationController');


// Route for uploading a reservation
router.get('/reservation/:reservationId', getReservation);
router.get('/reservation/:reservationId/:userId', getReservationDetails);
router.put('/reservation/:reservationId/:userId', updateReservationDetails);
router.delete('/reservation/:reservationId', deleteReservationById)
router.post('/reservation/add', addReservation);


module.exports = router;
