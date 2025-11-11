// This file contains the main JavaScript logic for the application, handling user interactions and dynamic content loading.

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    console.log("Social Share App is ready!");

    // Function to load the feed
    function loadFeed() {
        // Fetch posts from the server and display them
        fetch('/api/posts')
            .then(response => response.json())
            .then(data => {
                const feedContainer = document.getElementById('feed');
                feedContainer.innerHTML = ''; // Clear existing content
                data.forEach(post => {
                    const postElement = createPostElement(post);
                    feedContainer.appendChild(postElement);
                });
            })
            .catch(error => console.error('Error loading feed:', error));
    }

    // Function to create a post element
    function createPostElement(post) {
        const postDiv = document.createElement('div');
        postDiv.classList.add('post');
        postDiv.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.content}</p>
            <img src="${post.imageUrl}" alt="${post.title}" />
            <video controls>
                <source src="${post.videoUrl}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
        `;
        return postDiv;
    }

    // Load the feed when the page is loaded
    loadFeed();
});