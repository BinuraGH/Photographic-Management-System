const Photo = require('../../models/ContentManagement/GalleryModel');
const { containerClient } = require('../../azureConfig/azureConfig');

async function ImageHandle(req, res) {
    try {
        const { fileName, caption, fileType } = await extractMetadata(req.headers);

        // Upload image to Azure Blob Storage
        const imageUrl = await uploadImageStreamed(fileName, req);

        // Store metadata in MongoDB
        await storeMetadata(fileName, caption, fileType, imageUrl);

        res.status(201).json({ message: 'Image uploaded and metadata stored successfully', imageUrl });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

module.exports = {
    ImageHandle
};
