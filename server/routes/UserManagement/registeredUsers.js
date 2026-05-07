const express = require('express');
const router = express.Router();
const multer = require('multer');
const { 
    validateLogin,
    geAllUserDetails,
    updateUser,
    addUser,
    deleteUserByUserId,
    getUserIdByUsernameAndPassword
} = require('../../controller/UserManagement/registeredUsersController');

// Multer configuration for handling file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.get('/users/:userId', geAllUserDetails);
router.post('/users/login', validateLogin);
router.put('/users/:userId', updateUser);
router.post('/users/add', addUser);
router.delete('/users/:userId', deleteUserByUserId);
router.get('/users/login/:username/:password', getUserIdByUsernameAndPassword);

module.exports = router;