// ==========================================
// DRONE SURVEILLANCE DASHBOARD
// ==========================================


// Get HTML elements

const altitude = document.getElementById("altitude");
const speed = document.getElementById("speed");
const battery = document.getElementById("battery");
const gps = document.getElementById("gps");
const direction = document.getElementById("direction");

const heroAltitude = document.getElementById("heroAltitude");
const heroSpeed = document.getElementById("heroSpeed");


// Initial values

let currentAltitude = 120;
let currentSpeed = 10.4;
let currentBattery = 87;


// Update dashboard

function updateDashboard() {

    // Small random changes
    currentAltitude += (Math.random() - 0.5) * 4;
    currentSpeed += (Math.random() - 0.5) * 0.5;

    // Keep values in reasonable ranges
    currentAltitude = Math.max(
        50,
        Math.min(200, currentAltitude)
    );

    currentSpeed = Math.max(
        5,
        Math.min(20, currentSpeed)
    );


    // Display values

    altitude.textContent =
        Math.round(currentAltitude) + " m";

    heroAltitude.textContent =
        Math.round(currentAltitude) + " m";

    speed.textContent =
        currentSpeed.toFixed(1) + " m/s";

    heroSpeed.textContent =
        currentSpeed.toFixed(1) + " m/s";


    // Battery slowly decreases

    if (currentBattery > 10) {
        currentBattery -= 0.01;
    }

    battery.textContent =
        Math.round(currentBattery) + "%";


    // GPS status

    gps.textContent = "LOCKED";


    // Random direction

    const directions = [
        "NORTH",
        "NORTH-EAST",
        "EAST",
        "SOUTH-EAST",
        "SOUTH",
        "SOUTH-WEST",
        "WEST",
        "NORTH-WEST"
    ];

    const randomDirection =
        directions[Math.floor(Math.random() * directions.length)];

    direction.textContent = randomDirection;
}


// Update every 2 seconds

setInterval(updateDashboard, 2000);


// ==========================================
// VIDEO
// ==========================================

const video = document.getElementById("droneVideo");


// Show message if video cannot load

video.addEventListener("error", function () {

    console.log(
        "Video could not be loaded. Check the filename and location."
    );

});


// ==========================================
// START DASHBOARD
// ==========================================

updateDashboard();

console.log(
    "Drone Surveillance Dashboard loaded successfully."
);