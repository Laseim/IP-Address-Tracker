// 1. API CONFIGURATION

// Replace this value with your IPify API key.
const API_KEY = "at_kZIw7jsmhgrRQLNlDvkbfve43Lqp2"; 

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
            const errorDetails = await response.text();

            console.error("IPify response:", errorDetails);

            throw new Error(
                `Something went wrong: ${response.status}. Check your API key and account access.`
            );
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

    // Display IP address
    ipAddress.textContent = ip || "Unavailable";

    // Display location
    const city = location.city || location.region || "Unavailable";
    const country = location.country || "";

    locationElement.textContent = country
        ? `${city}, ${country}`
        : city;

    // Display timezone
    timezone.textContent = location.timezone
        ? `UTC ${location.timezone}`
        : "Unavailable";

    // Display ISP
    isp.textContent = provider || "Unavailable";

    // Check whether coordinates exist
    const latitude = location.lat;
    const longitude = location.lng;

    if (
        typeof latitude === "number" &&
        typeof longitude === "number"
    ) {

        const coordinates = [latitude, longitude];

        // Update map location
        map.setView(coordinates, 13);

        // Update marker
        marker.setLatLng(coordinates);

        marker.bindPopup(
            `<strong>${city}, ${country}</strong>`
        );

    } else {
        console.warn("Location coordinates are unavailable.");
    }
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


