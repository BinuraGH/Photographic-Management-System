require('dotenv').config();
const mongoose = require('mongoose');

const package = require('../../models/PaymentManagement/packageModel');

//Get package details by packageId
async function getPackage(req, res) {
    try {
        console.log('Package ID:', req.params.packageId);
        const payment = await package.findOne({ packageID: req.params.packageID });
        if (!package) {
            return res.status(404).json({ error: 'package not found' });
        }
        res.status(200).json(payment);
    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function getPackageDetails(req, res) {
    try {
        const {  packageID , packageType } = req.params;

        // Construct the query
        const query = { $and: [{packageID: packageID}, {packageType: packageType}] };
         
        const package = await package.findOne(query);

        if (!package) {
            return res.status(404).json({ error: 'package not found' });
        }
        
        res.status(200).json(payment);
    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


//Add new package to the database - create
async function addPackage(req, res) {
    try {
        const{
        
            packageID,
            packageName,
            packageType,
            Description,
            No_of_photographers,
            No_of_videographers,
            No_of_photos,
            Price

        } = req.body;

         // Create a new package document
         const newPackage = new package({

            packageID,
            packageName,
            packageType,
            Description,
            No_of_photographers,
            No_of_videographers,
            No_of_photos,
            Price
        })

       
        // Save the new package to the database
        await newPackage.save();
        res.status(201).json({ message: 'Package created successfully', package: newPackage });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


//Update package
async function updatePackage(req,res){
    try {
        const { packageID} = req.params; //fetch packageId from URL
        const { packageName,Description,No_of_photographers,No_of_videographers,No_of_photos,Price} = req.body;
        // Construct the query including parameters to be updated
        const query = {
            packageName,Description,No_of_photographers,No_of_videographers,No_of_photos,Price
    };

    
    const package = await package.findOneAndUpdate(query);
    if (!package) {
        return res.status(404).json({ error: 'package not found' });
    }
    res.status(200).json({ message: 'Package details updated successfully', package });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    
}

// Delete packages by packageId - Delete
async function deletePackageById(req, res) {
    try {
        const { packageID } = req.params;

        // Find the packages by packageId and delete it
        const deletedPackage = await packageID.findOneAndDelete({ packageID:packageID });

        if (!deletedPackage) {
            return res.status(404).json({ error: 'Package not found' });
        }

        res.status(200).json({ message: 'Package deleted successfully', deletedPackage });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


module.exports = {
    getPackage,
    getPackageDetails,
    deletePackageById,
    addPackage,
    updatePackage,  

}