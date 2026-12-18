// Initialize the map

// Temporary coordinates (Charlotte, NC)
const initialCoordinates = [35.2271, -80.8431];

// Create the map and set its initial view
const map = L.map("map").setView(initialCoordinates, 13);

// ==============================
// 2. ADD THE MAP TILES
// ==============================

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
}).addTo(map);

// ==============================
// 3. ADD A LOCATION MARKER
// ==============================

const marker = L.marker(initialCoordinates).addTo(map);

// Add a popup to the marker
marker.bindPopup("Initial Map Location").openPopup();
