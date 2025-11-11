// This file manages the file upload functionality, including form submission and progress tracking.

document.addEventListener('DOMContentLoaded', function() {
    const uploadForm = document.getElementById('uploadForm');
    const fileInput = document.getElementById('fileInput');
    const progressBar = document.getElementById('progressBar');
    const statusMessage = document.getElementById('statusMessage');

    uploadForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const files = fileInput.files;

        if (files.length === 0) {
            statusMessage.textContent = 'Please select a file to upload.';
            return;
        }

        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append('files[]', files[i]);
        }

        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/api/uploads', true);

        xhr.upload.addEventListener('progress', function(e) {
            if (e.lengthComputable) {
                const percentComplete = (e.loaded / e.total) * 100;
                progressBar.style.width = percentComplete + '%';
                progressBar.textContent = Math.round(percentComplete) + '%';
            }
        });

        xhr.onload = function() {
            if (xhr.status === 200) {
                statusMessage.textContent = 'Upload successful!';
                progressBar.style.width = '100%';
                progressBar.textContent = '100%';
                fileInput.value = ''; // Clear the input
            } else {
                statusMessage.textContent = 'Upload failed. Please try again.';
            }
        };

        xhr.send(formData);
    });
});