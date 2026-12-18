// 1. API CONFIGURATION

const API_KEY = "YOUR_IPIFY_API_KEY";

const API_URL = "https://geo.ipify.org/api/v2/country,city";

// 2. SELECT HTML ELEMENTS

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

const ipAddress = document.getElementById("ip-address");
const locationElement = document.getElementById("location");
const timezone = document.getElementById("timezone");
const isp = document.getElementById("isp");

const errorMessage = document.getElementById("error-message");

// 3. INITIALIZE LEAFLET MAP

const initialCoordinates = [35.2271, -80.8431];

const map = L.map("map").setView(initialCoordinates, 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
}).addTo(map);

const marker = L.marker(initialCoordinates).addTo(map);


// 4. FETCH IP ADDRESS INFORMATION

async function getIPAddress(searchQuery = "") {

    try {

        errorMessage.textContent = "";

        const url = new URL(API_URL);

        url.searchParams.set("apiKey", API_KEY);

        // Determine whether the user entered an IP or domain
        if (searchQuery) {

            const isIP =
                searchQuery.includes(":") ||
                /^\d{1,3}(\.\d{1,3}){3}$/.test(searchQuery);

            if (isIP) {
                url.searchParams.set("ipAddress", searchQuery);
            } else {
                url.searchParams.set("domain", searchQuery);
            }
        }

        // Send request to IPify
        const response = await fetch(url);

        // Handle unsuccessful responses
        if (!response.ok) {
            throw new Error("Unable to find IP address or domain.");
        }

        const data = await response.json();

        // Display information
        displayIPAddress(data);

    } catch (error) {

        console.error("API Error:", error);

        errorMessage.textContent = error.message;

    }
}


// 5. DISPLAY IP ADDRESS INFORMATION

function displayIPAddress(data) {

    const { ip, location, isp: provider } = data;

    // Update IP address
    ipAddress.textContent = ip;

    // Update location
    locationElement.textContent =
        `${location.city}, ${location.region} ${location.postalCode || ""}`;

    // Update timezone
    timezone.textContent = `UTC ${location.timezone}`;

    // Update ISP
    isp.textContent = provider || "Not available";

    // Get geographical coordinates
    const coordinates = [location.lat, location.lng];

    // Move map to the new location
    map.setView(coordinates, 13);

    // Move marker to the new location
    marker.setLatLng(coordinates);

    // Update marker popup
    marker.bindPopup(
        `<strong>${location.city}, ${location.country}</strong>`
    );
}

// 6. SEARCH FORM EVENT LISTENER

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const searchQuery = searchInput.value.trim();

    if (!searchQuery) {
        errorMessage.textContent = "Please enter an IP address or domain.";
        return;
    }

    getIPAddress(searchQuery);

});


// Automatically retrieve the visitor's IP address
getIPAddress();


