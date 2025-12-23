// 1. Initial State
let count = 0;

// 2. Select Elements
const valueDisplay = document.querySelector('#value');
const btns = document.querySelectorAll('.btn');

// 3. Add Event Listeners to ALL buttons at once
// We loop over the NodeList of buttons
btns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
        
        // Check which button was clicked using its class
        const styles = e.currentTarget.classList;

        // Update State
        if (styles.contains('decrease')) {
            count--;
        } else if (styles.contains('increase')) {
            count++;
        } else {
            count = 0;
        }

        // Update UI Color (The "Senior" Touch)
        if (count > 0) {
            valueDisplay.style.color = "green";
        }
        if (count < 0) {
            valueDisplay.style.color = "red";
        }
        if (count === 0) {
            valueDisplay.style.color = "#222";
        }

        // Render State to HTML
        valueDisplay.textContent = count;
    });
});