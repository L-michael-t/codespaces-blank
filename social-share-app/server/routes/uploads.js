const express = require('express');
const multer = require('multer');
const uploadController = require('../controllers/uploadController');

const router = express.Router();

// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

// Route for uploading files
router.post('/upload', upload.single('file'), uploadController.handleFileUpload);

// Route for getting uploaded files
router.get('/files', uploadController.getUploadedFiles);

module.exports = router;