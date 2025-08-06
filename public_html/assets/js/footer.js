// footer.js
fetch('../footer.html') // Update the path based on your file structure
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.text();
    })
    .then(html => {
        const footerContainer = document.getElementById('footer-container');
        if (footerContainer) {
            footerContainer.innerHTML = html;

            // Dynamically set the year after footer loads
            const yearElement = document.getElementById("year");
            if (yearElement) {
                yearElement.textContent = new Date().getFullYear();
            } else {
                console.error("Element with id 'year' not found in dynamically loaded footer.");
            }
        } else {
            console.error('Error: #footer-container element not found.');
        }
    })
    .catch(err => console.error('Error loading footer:', err));
