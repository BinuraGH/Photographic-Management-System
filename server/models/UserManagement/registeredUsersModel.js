const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const registeredUsersSchema = new Schema({
    userId: {
        type: String,
        required: true
    },
    username:{
        type:String,
        required: true 
    },
    email:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    dateOfBirth:{
        type:Date,
        required:true
    },
    contact:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default: 'User' // Default value set to 'User'
    },
    password:{
        type:String,
        required:true
    }
})

module.exports = mongoose.model('RegisteredUser', registeredUsersSchema)