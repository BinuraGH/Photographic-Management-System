//Panchali
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');

//Event Management import routes
const eventPhotoRoutes = require('./routes/EventManagement/eventPhotoAlbums');
const eventPhotosNewRoutes = require('./routes/EventManagement/eventPhotos');
const albumPhotosRoute = require('./routes/EventManagement/photoAlbums');
const albumVideosRoute = require('./routes/EventManagement/videoAlbums');
const albumDetails = require('./routes/EventManagement/albumDetails');
const staffDetails = require('./routes/EventManagement/staffDetails');
const searchEvent = require('./routes/EventManagement/eventSearch');
const userWiseEventsRoutes = require('./routes/EventManagement/eventsUserWise');
const userEventRoutes = require('./routes/EventManagement/userEventDetails');
const allAlbumsRoutes = require('./routes/EventManagement/allAlbums');

//EventReservation import routes
const eventReservation = require('./routes/EventReservationManagement/reservation');

//Staff Management import routes
const StaffManagementTask = require('./routes/StaffManagement/task');

//Feedback and Reservation import routes
const feedback = require('./routes/FeedbackReviewManagement/feedback');
const staffRatings = require('./routes/FeedbackReviewManagement/staffRatings');

//User Management import routes
const adminRoutes = require('./routes/UserManagement/admin');
const regUserRoutes = require('./routes/UserManagement/registeredUsers');

//Payament Management import routes
const imagePayRoutes = require('./routes/PaymentManagement/imagePayment');
const packageRoutes = require('./routes/PaymentManagement/package');
const paymentRoutes = require('./routes/PaymentManagement/payment');

//Content Management import routes
const galleryRoutes = require('./routes/ContentManagement/GalleryRoutes');

//Calendar and Scheduling import routes
const calendarRoutes = require('./routes/CalendarScheduleManagement/schedule');

// express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({mssg: 'Welcome to photographic app'})
})

// routes
//EventManagement
app.use('/api/eventPhotoAlbum', eventPhotoRoutes);
app.use('/api/eventPhotos',eventPhotosNewRoutes);
app.use('/api/album', albumPhotosRoute);
app.use('/api/video', albumVideosRoute);
app.use('/api/eventAlbum', albumDetails, staffDetails);
app.use('/api/events', searchEvent, userWiseEventsRoutes);
app.use('/api/details', userEventRoutes);
app.use('/api/allDetails', allAlbumsRoutes)

//EventReservation
app.use('/api/eventReservation', eventReservation);

//Staff Management 
app.use('/api/staff', StaffManagementTask);

//feedback and reservation
app.use('/api/feedback', feedback);
app.use('/api/staffRating', staffRatings);

//User Management
app.use('/api/adminTask', adminRoutes);
app.use('/api/regUserTask', regUserRoutes);

//Payamnet Management
app.use('/api/images', imagePayRoutes);
app.use('/api/eventPackage', packageRoutes);
app.use('/api/pay', paymentRoutes);

//Content Management
app.use('/api/contentGallery', galleryRoutes);

//Calendar and Scheduling Management
app.use('/api/calendar', calendarRoutes);

// connect to db
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to database');

    // listen to port
    app.listen(process.env.PORT, () => {
      console.log('Listening for requests on port', process.env.PORT);
    });
  })
  .catch((err) => {[[]]
    console.error('Error connecting to database:', err);
  });


module.exports = app;
