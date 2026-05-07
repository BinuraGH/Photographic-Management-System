require('dotenv').config;
const mongoose = require('mongoose');
const Admin = require('../../models/UserManagement/adminModel');
const Staff = require('../../models/UserManagement/staffUsersModel');
const Event = require('../../models/EventReservationManagement/reservationModel');
const User = require('../../models/UserManagement/registeredUsersModel');
// const bcrypt = require('bcrypt');

async function getAdmin(req,res){
    try {
        const {adminId,email} = req.params;

        const query = {
            adminId,
            email,
        };
        console.log('Admin ID: ',query);
        const admin = await Admin.findOne(query);
        if(!admin){
            return res.status(404).json({message: 'Admin not found'});
        }
        return res.status(200).json({admin});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

async function validateLogin(req,res){
    try{
        const{email,password} = req.body;

        //Find the admin by username
        const admin = await Admin.findOne({email});

        if(!admin){
            return res.status(404).json({message: 'Admin not found'});
        }
        //Check if password is correct
        // const passwordMatch = await bcrypt.compare(password, admin.password);
        if(admin.password!==password){
            return res.status(400).json({message: 'Invalid password'});
        }

        return res.status(200).json({message: 'Login successful', username: admin.username});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

async function addStaff(req, res) {
    try {
        const { staffId, empName, email, contact, role, password } = req.body;

        // Check if staffId or email already exist in the database
        const existingStaff = await Staff.findOne({ $or: [{ staffId }, { email }] });
        if (existingStaff) {
            return res.status(400).json({ message: 'Staff with the same staffId or email already exists' });
        }

        // Create a new Staff instance
        const staff = new Staff({
            staffId,
            empName,
            email,
            contact,
            role,
            password,
        });

        // Save the new staff member in the database
        await staff.save();
        return res.status(201).json({ message: 'Staff added successfully' });
    } catch (error) {
        console.error('Error: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}


async function getAllStaffDetails(req,res){
    try {
        const {staffId} = req.params;

        const query = {
            staffId,
        };
        const staffDetails = await Staff.findOne(query);

        if(!staffDetails){
            return res.status(404).json({message: 'Staff memeber not found'});
        }
        return res.status(200).json({staffDetails});
    }catch(error){
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

// Function to get user details with specific fields
async function getUserTableData(req, res) {
    try {
        // Fetch user details with specific fields
        const users = await User.find({}, 'userId username role');
 
        // Check if any users are found
        if (users.length === 0) {
            return res.status(404).json({ error: 'No users found' });
        }
 
        // Return the found users
        res.status(200).json(users);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}
async function getStaffTableData(req, res) {
    try {
        // Fetch user details with specific fields
        const staffUsers = await Staff.find({}, 'staffId empName role');
 
        // Check if any users are found
        if (staffUsers.length === 0) {
            return res.status(404).json({ error: 'No users found' });
        }
 
        // Return the found users
        res.status(200).json(staffUsers);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function updateStaffDetails(req,res){
    try {
        const {staffId} = req.params;
        const updateData = req.body;

        const query = {
            staffId,
        };

        const updatestaff = await Staff.findOne(query);

        if(!updatestaff){
            return res.status(404).json({message: 'Staff member not found'});
        }

        //Update the staff details
        updatestaff.empName = updateData.empName || updatestaff.empName;
        updatestaff.email = updateData.email || updatestaff.email;
        updatestaff.contact = updateData.contact || updatestaff.contact;
        updatestaff.password = updateData.password || updatestaff.password;
        updatestaff.role = updateData.role || updatestaff.role;

        await updatestaff.save();
        return res.status(200).json({message: 'Staff details updated successfully', updatestaff});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

async function deleteStaffByID(req,res){
    try {
        const {staffId} = req.params;
        const deleteStaff = await Staff.findOneAndDelete({staffId});
        if(!deleteStaff){
            return res.status(404).json({message: 'Staff member not found'});
        }
        return res.status(200).json({message: 'Staff member deleted successfully'});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}
async function getUserdetails(req,res){
    try{
        console.log('User ID: ',req.params.userId);

        //Fetch user details usign userId from registereduser model
        const user = await User.findOne({userId: req.params.userId});

        if(!user){
            return res.status(404).json({message: 'User not found'});
        }

        //Fectch event detials from reservatio nmodel
        const events = await Event.findOne({userId: req.params.userId});

        if(!events){
            return res.status(404).json({message: 'Event not found'});
        }

        //Extract relevent details from events
        const eventdata ={
            userId:events.userId,
            username:user.username,
            reservationId:events.reservationId,
            eventName:events.eventName,
            eventDate:events.eventDate,
        };

        return res.status(200).json({message: 'User details fetched successfully', eventdata});

    }catch(error){
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}
async function deleteUserByID(req,res){
    try {
        const {userId} = req.params;
        const deleteUser = await User.findOneAndDelete({userId});
        if(!deleteUser){
            return res.status(404).json({message: 'User not found'});
        }
        return res.status(200).json({message: 'User deleted successfully'});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

async function searchEventsByRole(req, res) {
    try {
        const { role } = req.query;
 
        // Check if role is provided in the request
        if (!role) {
            return res.status(400).json({ error: 'Role parameter is required' });
        }
 
        // Ensure role is a string and escape special characters
        const regexPattern = new RegExp(role.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
 
        // Search events by role
        const staffUsers = await Staff.find({ role: regexPattern });
 
        if (staffUsers.length === 0) {
            return res.status(404).json({ error: 'No staff users found for the given role' });
        }
 
        // Return the found staff users
        res.status(200).json(staffUsers);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// const AdminupdateUser = async (req, res) => {
//     const userId = req.params.userId;
//     const updates = req.body;

//     try {
//         const user = await User.findByIdAndUpdate(userId, updates, { new: true });
//         if (!user) {
//             return res.status(404).json({ error: 'User not found' });
//         }
//         res.json(user);
//     } catch (err) {
//         res.status(500).json({ error: 'Server error' });
//     }
// };

// async function updateAdminUserdetails(req,res) {

//     const {userId,reservationId} = req.params;
//     const {userName, eventName, eventDate } = req.body; 


//      try {
//         // Find the registered user by userId
//         const user = await User.findOne({ userId });

//         if (!user) {
//             return res.status(404).json({ error: 'User not found' });
//         }

//         // Update the user's userName if provided
//         if (userName) {
//             user.username = userName;
//         }

//         // Save the updated user data
//         await user.save();

//         // Find the reservation by reservationId
//         const reservation = await Event.findOne({ reservationId });
//         if (!reservation) {
//             return res.status(404).json({ error: 'Reservation not found' });
//         }

//         // Update the reservation data
//         reservation.userId = userId;
//         reservation.eventName = eventName;
//         reservation.eventDate = eventDate;

//         // Save the updated reservation data
//         await reservation.save();

//         return res.status(200).json({ user, reservation }); // Return the updated user and reservation
//     } catch (error) {
//         return res.status(500).json({ error: `Error updating reservation: ${error.message}` });
//     }
// }

async function updateAdminUserdetails(req,res){
    try {
        const {userId} = req.params;
        const updateData = req.body;

        const query = {
            userId,
        };

        const updateEvent = await Event.findOne(query);

        if(!updateEvent){
            return res.status(404).json({message: 'Event not found'});
        }

        updateEvent.eventName = updateData.eventName || updateEvent.eventName;
        updateEvent.eventDate = updateData.eventDate || updateEvent.eventDate;
        

        await updateEvent.save();
        return res.status(200).json({message: 'Admin User details updated successfully', updateEvent});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}


module.exports = {
    getAdmin,
    validateLogin,
    addStaff,
    getAllStaffDetails,
    updateStaffDetails,
    deleteStaffByID,
    getUserTableData,
    getStaffTableData,
    getUserdetails,
    deleteUserByID,
    searchEventsByRole,
    updateAdminUserdetails
};