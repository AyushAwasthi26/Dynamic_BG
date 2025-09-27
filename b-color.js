// Generate a Random Color
const randomColor = function () {
    const h = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += h[Math.floor(Math.random() * 16)];
    }
    return color;
};

let intervalId;

const startChangingColor = function () {
    if (!intervalId) {
        // This is the correct setInterval call.
        intervalId = setInterval(changeBgColor, 1000);
    }

    // This is the correct, definitive definition of the function that runs every second.
    function changeBgColor() {
        const newColor = randomColor();
        
        // 1. Set the background color
        document.body.style.backgroundColor = newColor;
        
        // 2. Update the new display status element (Your fix)
        const statusDisplay = document.querySelector('#display-status');
        if (statusDisplay) {
            statusDisplay.textContent = newColor;
        }
    }
};

const stopChangingColor = function () {
    clearInterval(intervalId);
    // Reset the flag to allow the next click to start a new interval
    intervalId = null; 
    
    // Optional: Reset the status display when stopped
    const statusDisplay = document.querySelector('#display-status');
    if (statusDisplay) {
        statusDisplay.textContent = 'STOPPED';
    }
};

document.querySelector('#start').addEventListener('click', startChangingColor);
document.querySelector('#stop').addEventListener('click', stopChangingColor);