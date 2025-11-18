// Registers a function that will run after the whole page (DOM, images, CSS, etc.) has loaded 
// this is done to ensure document.getElementById finds the elements.
window.addEventListener("load", function() {
    // const buttons and display, used to get the element of them. 
    // Instead of getting the element of each button, we just attach a listener on the parent container that holds all the buttons.
    const buttons = document.getElementById("buttons");
    const display = document.getElementById("display");

    buttons.addEventListener("click", function(event) {
        // The event.target is the actual element that was clicked (one of the t1 buttons)
        // This is called Event delegation pattern, we listen on the parent and inspect the target.
        const clicked = event.target;

        // Check if the clicked element has the "t1" class. We filter out clicks that don't hit buttons.
        if (clicked.classList.contains("t1")) {
            // Append the text content of the clicked button (like 7 or +) to the display.
            // Repeated clicks accumulate.
            display.innerText += clicked.innerText;
        }
    });
});