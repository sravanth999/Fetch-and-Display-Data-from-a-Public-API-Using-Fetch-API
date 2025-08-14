// script.js
const API_URL = "https://jsonplaceholder.typicode.com/users";
const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");

// Function to fetch data
async function fetchUsers() {
    userContainer.innerHTML = "<p>Loading...</p>";
    try {
        let response = await fetch(API_URL);

        // Handle network errors or bad response
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        let users = await response.json();
        displayUsers(users);

    } catch (error) {
        userContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    }
}

// Function to display data
function displayUsers(users) {
    userContainer.innerHTML = "";
    users.forEach(user => {
        const userCard = document.createElement("div");
        userCard.classList.add("user-card");
        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;
        userContainer.appendChild(userCard);
    });
}

// Reload button event
reloadBtn.addEventListener("click", fetchUsers);

// Initial fetch
fetchUsers();
