// --- DYNAMIC BETA WAVE LIVE TIMER ENGINE ---

// Dynamic target generation: Agar current date Jan 1, 2026 se aage hai, 
// toh yeh automatic agle wave ke liye current date se 15 din aage ka target set karega.
let targetDateString = "Jan 1, 2026 00:00:00";
let launchDate = new Date(targetDateString).getTime();
const nowBuffer = new Date().getTime();

if (launchDate - nowBuffer < 0) {
    // Event past ho chuka hai, toh dynamic Wave 2 active karein (current date + 15 days)
    const dynamicTarget = new Date();
    dynamicTarget.setDate(dynamicTarget.getDate() + 15); 
    dynamicTarget.setHours(0, 0, 0, 0); // Midnight lock
    launchDate = dynamicTarget.getTime();
}

const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = launchDate - now;

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // DOM Binding with safe checks
    if (document.getElementById("days")) document.getElementById("days").innerText = days.toString().padStart(2, '0');
    if (document.getElementById("hours")) document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    if (document.getElementById("minutes")) document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    if (document.getElementById("seconds")) document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

    // If the countdown is finished
    if (distance < 0) {
        clearInterval(timer);
        const headline = document.querySelector("h2");
        if (headline) {
            headline.innerText = "TALENT MATRIX DISPATCHED";
        }
    }
}, 1000);

// --- WAITLIST PRIORITY INJECTION ---
function joinWaitlist() {
    const emailInput = document.getElementById('waitlistEmail');
    if (!emailInput) return;
    
    const email = emailInput.value.trim();
    if (email) {
        alert(`✓ ACCESS REQUEST LOGGED: Node [${email}] synchronized with Wave 2 Priority Queue.`);
        emailInput.value = ""; // Clear buffer
    } else {
        alert("System Notice: Identity authorization payload required.");
    }
}