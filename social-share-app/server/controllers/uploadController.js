const multer = require('multer');
const path = require('path');

// Set up storage for uploaded files
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../uploads'));
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Append timestamp to the file name
    }
});

// Initialize multer with the storage configuration
const upload = multer({ storage: storage });

// Controller for handling file uploads
const uploadController = {
    uploadFile: (req, res) => {
        upload.single('file')(req, res, (err) => {
            if (err) {
                return res.status(500).json({ message: 'File upload failed', error: err });
            }
            res.status(200).json({ message: 'File uploaded successfully', file: req.file });
        });
    }
};

module.exports = uploadController;