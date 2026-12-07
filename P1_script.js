function showTime() {
const time = new Date();
let hours = time.getHours();
let minutes = time.getMinutes();
let seconds = time.getSeconds();
const am_pm = hours >= 12 ? "PM" : "AM";

hours = hours % 12 || 12; // Convert to 12-hour format
hours = hours < 10 ? "0" + hours : hours;
minutes = minutes < 10 ? "0" + minutes : minutes;
seconds = seconds < 10 ? "0" + seconds : seconds;

const currentTime = `${hours}:${minutes}:${seconds} ${am_pm}`;
document.getElementById("clock").textContent = currentTime;
}

setInterval(showTime, 1000); // Update every second
showTime(); // Initialize immediately