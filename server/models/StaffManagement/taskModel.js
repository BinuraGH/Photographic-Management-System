const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const TaskSchema = new Schema({

    TaskId:{
       type:String,
       required:true
    },
    TaskName:{

        type:String,
        required:true
},
    TaskDescription:{

        type:String,
        required:true
    },
    StaffMember:{
        
        type:String,
        required:true

    },
    Action:{
        type:String,
        required:true
    }
});

module.exports = mongoose.model('Task',TaskSchema);