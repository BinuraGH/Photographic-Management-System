const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const ReservationSchema = new Schema({
    userId: {
        type: String,
        required: true
    },
    reservationId:{
        type: String,
        required: true
    },
    customer_name:{
        type:String,
        required: true 
    },
    address:{
        type:String,
        required:true
    },
    contactNo1:{
        type:String,
        required:true
    },
    contactNo2:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    eventType:{
        type:String,
        required:true
    },
    eventName:{
        type:String,
        required:true
    },
    eventLocation:{
        type:String,
        required:true
    },
    eventDate:{
        type:String,
        required:true
    },
    startTime:{
        type:String,
        required:true
    },
    duration:{
        type:String,
        required:true
    },
    guestCount:{
        type:String,
        required:true
    },
    photographer:{
        type:String
    },
    specialRequest:{
        type:String
    }
})

const reservation = mongoose.model('Reservation', ReservationSchema)

module.exports = reservation;