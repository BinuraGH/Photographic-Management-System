const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const CalendarScheduleDetails = new Schema({
    ScheduleId:{
        type:String,
        required: true 
    },
    EventId:{
        type:String,
        required:true
    },
    UserID:{
        type:String,
        required:true
    },
    Customer_name:{
        type:String,
        required:true
    },
    EventName:{
        type:String,
        required:true
    },
    eventType:{
        type:String,
        required:true
    },
    EventDate:{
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
    EventLocation:{
        type:String,
        required:true
    },
    Photographer:{
        type:String,
        required:true
    },
    SpecialRequest:{
        type:String,
        required:true
    }

})

const CalendarSchedule = mongoose.model('CalSchedule', CalendarScheduleDetails);

module.exports = CalendarSchedule;