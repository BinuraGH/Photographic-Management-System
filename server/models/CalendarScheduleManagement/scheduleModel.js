const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const ScheduleSchema = new Schema({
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
    StaffID:{
        type:Array,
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

module.exports = mongoose.model('Schedule', ScheduleSchema)