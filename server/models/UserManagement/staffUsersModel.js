const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const staffUsersSchema = new Schema({
    staffId: {
        type: String,
        required: true
    },
    empName:{
        type:String,
        required: true 
    },
    email:{
        type:String,
        required:true
    },
    contact:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

module.exports = mongoose.model('StaffUser', staffUsersSchema)