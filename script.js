//your JS code here. If required.
// Select the element with id 'level'
const element = document.getElementById('level');

// Initialize a counter for the DOM level
let level = 0;

// Traverse up the DOM tree
while (element) {
    level++;
    element = element.parentNode; // Move to the parent
}

// Display the level using alert
alert(`The level of the element is: ${level}`);