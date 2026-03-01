// 1. Find all buttons that are meant to be counters
const counterButtons = document.querySelectorAll('.counter-logic');

// 2. Loop through every button found on the page
counterButtons.forEach(button => {
    
    button.addEventListener('click', function() {
        // Read the "sticky notes" from the HTML
        const increment = parseInt(this.getAttribute('data-increment'));
        const targetId = this.getAttribute('data-target');
        const displayElement = document.getElementById(targetId);
        
        // Get the current number, add the increment, and update
        let currentNum = parseInt(displayElement.innerText);
        displayElement.innerText = currentNum + increment;
        
        console.log(`Added ${increment} to ${targetId}`);
    });
});