# Social Share App

## Overview
The Social Share App is a web application that allows users to upload and share files, photos, and videos. It provides a platform for users to interact with each other through a feed of shared content, personal profiles, and an easy-to-use upload interface.

## Project Structure
```
social-share-app
├── public
│   ├── index.html        # Main entry point of the application
│   ├── feed.html        # Displays a feed of posts from all users
│   ├── profile.html     # Shows user profiles and their uploaded content
│   ├── upload.html      # Allows users to upload files, photos, and videos
│   ├── css
│   │   └── styles.css   # CSS styles for the application
│   ├── js
│   │   ├── app.js       # Main JavaScript logic for user interactions
│   │   └── upload.js    # Manages file upload functionality
│   └── components
│       ├── post.html    # HTML structure for individual posts
│       └── navbar.html   # Navigation bar for the application
├── server
│   ├── server.js        # Main server file for Express application
│   ├── routes
│   │   └── uploads.js   # Routes for handling file uploads
│   └── controllers
│       └── uploadController.js # Logic for processing file uploads
├── uploads              # Directory for storing uploaded files
├── .gitignore           # Specifies files to be ignored by Git
├── package.json         # Configuration file for npm
└── README.md            # Documentation for the project
```

## Features
- User authentication and profile management
- Upload functionality for files, photos, and videos
- Feed displaying posts from all users
- Responsive design for mobile and desktop views

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd social-share-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
1. Start the server:
   ```
   npm start
   ```
2. Open your browser and navigate to `http://localhost:3000` to access the application.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.