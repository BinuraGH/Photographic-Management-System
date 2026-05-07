
const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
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
    } = require('../../controller/UserManagement/adminController');
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.get('/admin/:adminId/:email', getAdmin);
router.post('/admin/login', validateLogin);//login
router.post('/admin/add', addStaff);
router.get('/admin/:staffId', getAllStaffDetails);//get all staff details
router.put('/admin/:staffId', updateStaffDetails);
router.delete('/admin/:staffId', deleteStaffByID);
router.get('/userTableData', getUserTableData);
router.get('/staffTableData', getStaffTableData);
router.get('/admin_user/:userId', getUserdetails);
router.delete('/user/:userId', deleteUserByID);
router.get('/searchEventsByRole', searchEventsByRole);
router.put('/admin/updateUserDetails/:userId',updateAdminUserdetails);
module.exports = router;