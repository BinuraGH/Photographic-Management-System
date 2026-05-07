//import dotenv file
require('dotenv').config;

const mongoose = require('mongoose');
const Task =  require('../../models/StaffManagement/taskModel');

//Add new task
async function addTask(req, res) {
    try {
        const { TaskId,TaskName,TaskDescription,StaffMember,Action } = req.body; // Extract from req.body instead of req.params

        const newTask = new Task({
            TaskId,
            TaskName,
            TaskDescription,
            StaffMember,
            Action
        });

        // Save the new task to the database
        await newTask.save();

        res.status(201).json({ message: 'New task added successfully', Task: newTask });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}
//Update task
async function updateTask(req,res){
    try {
        const { TaskId} = req.params; //fetch TaskId from URL
        const { TaskName,TaskDescription, StaffMember, Action} = req.body;
        // Construct the query including parameters to be updated
        const query = {
            TaskName,TaskDescription, StaffMember, Action
    };

    
    const task = await Task.findOneAndUpdate(query);
    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ message: 'Task details updated successfully', task });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    
}
//Delete Task
async function deleteTask(req, res) {
    try {
        const { TaskId } = req.params;

        // Find the tasks by TaskId and delete it
        const deleteTask = await Task.findOneAndDelete(TaskId);

        if (!deleteTask) {
            return res.status(404).json({ error: 'Task not found' });
        }

        res.status(200).json({ message: 'Task deleted successfully', deleteTask });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}
//Get Task by Id-Read

//async function to get request and response as parameters
//then return a JSON of the requested data from database

async function getTaskById(req, res) {
    try{
         console.log('Task ID: ', req.params.TaskId);
         const task = await Task.findOne({TaskId: req.params.TaskId});
         if (!task) {
             return res.status(404).json({ error: 'Task not found' });
         }
         res.status(200).json({ message: 'Task details fetched successfully', task });
         res.status(200).json(task);
    }catch(error){
        console.error('Error: ',error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
}

module.exports = {
    addTask,
    updateTask,
    deleteTask,
    getTaskById
};
