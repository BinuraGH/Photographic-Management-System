require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../../models/UserManagement/registeredUsersModel');
// const bcrypt = require('bcrypt');

//Read all user details
async function geAllUserDetails( req, res){
    try {
        const { userId } = req.params;

        const query = {
            userId,
        };
        const userDetalis = await User.findOne(query);

        if(!userDetalis){
            return res.status(404).json({message: 'User not found'});
        }
        return res.status(200).json({userDetalis});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

async function validateLogin(req,res){
    try {
        const {email,password}= req.body;

        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({message: 'User not found'});
        }
        //compare the user entered password and the hashed password stored in the database
        // const passwordMatch = await bcrypt.compare(password, user.password);
        if(user.password !== password){
            return res.status(400).json({message: 'Invalid password'});
        }

        return res.status(200).json({message: 'Login successful', email});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}


//update User details in Account deatils page 
async function updateUser(req,res){
    try {
        const {userId} = req.params; //UserId is passing thoriugh URL params
        const updateData = req.body; //Data to be updated is passing through the request body

        //find the user by userId and update the user details
        const updateuser =  await User.findOne({userId});

        if(!updateuser){
            return res.status(404).json({message: 'User not found'});
        }

        //Update user data
        updateuser.username = updateData.username || updateuser.username; //update the data or keep the exsisting data if nothing changed
        updateuser.email = updateData.email || updateuser.email;
        updateuser.address = updateData.address || updateuser.address;
        updateuser.contact = updateData.contact || updateuser.contact;

        //Save the updated user data
        await updateuser.save();

         res.status(200).json({message: 'User updated successfully'});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

//Add user to the database
async function addUser(req,res){
    try {
        const {userId,username,email,address,dateOfBirth,contact,password} = req.body;

        //check if the email already exsits
        const existingUser = await User.findOne({$or : [{email} , {username},{userId}] });

        if(existingUser){
            return res.status(400).json({message: 'Username or email already exists'});
        }

        const newuser = new User({
            userId:userId,
            username,
            email,
            address,
            dateOfBirth,
            contact,
            password,

        });

        //save the user
        await newuser.save();

        res.status(201).json({message: 'New User added successfully', user: newuser});
    } catch (error) {
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

//delete User
async function deleteUserByUserId(req,res){
    try {
        const {userId} = req.params;
        const deleteUser = await User.findOneAndDelete({userId});
        if(!deleteUser){
            return res.status(404).json({message: 'User not found'});
        }
        res.status(200).json({message: 'User deleted successfully', user: deleteUser});
    } catch (error){
        console.error('Error: ',error);
        res.status(500).json({message: 'Internal server error'});
    }
}

async function getUserIdByUsernameAndPassword(req, res) {
    try {
        const { username, password } = req.params;

        // Find the user by username
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Compare the entered password with the stored password
        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        // Return the user ID if the username and password match
        return res.status(200).json({ userId: user.userId });
    } catch (error) {
        console.error('Error: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    validateLogin,
    geAllUserDetails,
    updateUser,
    addUser,
    deleteUserByUserId,
    getUserIdByUsernameAndPassword
};