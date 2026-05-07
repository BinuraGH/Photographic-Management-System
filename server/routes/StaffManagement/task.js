const express = require('express');
const router = express.Router();

const{
    addTask,
    updateTask,
    deleteTask,
    getTaskById
} = require('../../controller/StaffManagement/taskController');

//route for managing tasks in staff management
router.post('/tasks/add', addTask);
router.put('/tasks/:TaskId', updateTask);
router.delete('/tasks/:TaskId', deleteTask);
router.get('/tasks/:TaskId', getTaskById);
//exporting the router

module.exports = router;

