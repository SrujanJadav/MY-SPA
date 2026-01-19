// Get references to the search bar and button
const searchBtn = document.getElementById('search-btn');
const searchDiv = document.querySelector('.search');

// Toggle the search bar's visibility
searchBtn.addEventListener('click', () => {
    searchDiv.classList.toggle('active'); // Toggle the 'active' class
});