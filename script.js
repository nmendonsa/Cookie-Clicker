let cookies = 0;
let cps = 0; // Cookies per second
let upgradeCost = 10; // Initial upgrade cost

// Color tracking
let currentColor = 'classic';

const colors = {
    classic: { name: 'Classic', cost: 0, unlocked: true, image: 'cookie-classic.jpg' },
    chocolate: { name: 'Chocolate', cost: 50, unlocked: false, image: 'Oreo.jpg' },
    golden: { name: 'Golden', cost: 200, unlocked: false, image: 'gold.jpg' }
};

// Random Events System
const randomEvents = [
    // Positive events
    { message: "Bake sale! +10 cookies", cookies: 10, type: 'positive', showImage: false },
    { message: "Cookie blessing! +25 cookies", cookies: 25, type: 'positive', showImage: false },
    { message: "Lucky day! +50 cookies", cookies: 50, type: 'positive', showImage: false },
    { message: "Cookie jackpot! +100 cookies", cookies: 100, type: 'positive', showImage: false },
    
    // Negative events (only when cookies >= 100)
    { message: "Cookie Monster ate some cookies! -5 cookies", cookies: -5, type: 'negative', showImage: false },
    { message: "Oven burned! -10 cookies", cookies: -10, type: 'negative', showImage: false },
    
    // Neutral/Fun events (show image)
    { message: "A wild cookie appeared!", cookies: 0, type: 'neutral', showImage: true }
];

// Update the displayed cookie count
function updateCookies() {
    document.getElementById("cookieCount").innerText = cookies;
}

// Click event for the big cookie
document.getElementById("cookie").addEventListener("click", function() {
    cookies++;
    updateCookies();
});

// Function to buy an auto-clicker upgrade
function buyUpgrade() {
    if (cookies >= upgradeCost) {
        cookies -= upgradeCost;
        cps++;
        upgradeCost = Math.floor(upgradeCost * 1.5); // Increase cost by 50%
        document.getElementById("upgradeCost").innerText = upgradeCost;
        updateCookies();
    } else {
        alert("Not enough cookies!");
    }
}

// Function to buy or select a color
function buyColor(colorKey) {
    const color = colors[colorKey];
    
    // If already unlocked, just switch to this color
    if (color.unlocked) {
        currentColor = colorKey;
        updateCookieColor();
        return;
    }
    
    // If not unlocked, try to buy it
    if (cookies >= color.cost) {
        cookies -= color.cost;
        color.unlocked = true;
        currentColor = colorKey;
        updateCookies();
        updateCookieColor();
        updateColorStatus(colorKey);
    } else {
        alert("Not enough cookies!");
    }
}

// Update the cookie's visual image
function updateCookieColor() {
    const cookieImg = document.getElementById('cookie');
    const color = colors[currentColor];
    cookieImg.src = color.image;
}

// Update button text to show "Owned" when unlocked
function updateColorStatus(colorKey) {
    const statusSpan = document.getElementById(colorKey + 'Status');
    statusSpan.innerText = 'Owned';
}

// Function to trigger a random event
function triggerRandomEvent() {
    // Filter available events
    let availableEvents = randomEvents.filter(event => {
        // Exclude negative events if player has less than 100 cookies
        if (event.type === 'negative' && cookies < 100) {
            return false;
        }
        return true;
    });
    
    // Pick random event from available ones
    const randomIndex = Math.floor(Math.random() * availableEvents.length);
    const event = availableEvents[randomIndex];
    
    // Apply cookie change
    cookies += event.cookies;
    updateCookies();
    
    // Display the event
    displayRandomEvent(event);
}

// Function to display random event on screen
function displayRandomEvent(event) {
    // Create event container
    const eventDiv = document.createElement('div');
    eventDiv.className = 'random-event';
    eventDiv.textContent = event.message;
    
    // Random position on screen
    const randomX = Math.random() * (window.innerWidth - 300); // 300px buffer
    const randomY = Math.random() * (window.innerHeight - 200); // 200px buffer
    eventDiv.style.left = randomX + 'px';
    eventDiv.style.top = randomY + 'px';
    
    // If event shows image, add it
    if (event.showImage) {
        const img = document.createElement('img');
        img.src = 'animal.jpg';
        img.className = 'event-image';
        eventDiv.appendChild(img);
    }
    
    // Add to page
    document.body.appendChild(eventDiv);
    
    // Remove after 5 seconds
    setTimeout(function() {
        eventDiv.remove();
    }, 5000);
}

// Function to schedule next random event
function scheduleNextEvent() {
    // Random time between 5-30 seconds (5000-30000 milliseconds)
    const randomTime = Math.random() * (30000 - 5000) + 5000;
    
    setTimeout(function() {
        triggerRandomEvent();
        scheduleNextEvent(); // Schedule the next one
    }, randomTime);
}

// Start the random event system
scheduleNextEvent();

// Auto-generate cookies every second
setInterval(function() {
    cookies += cps;
    updateCookies();
}, 1000);