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

        // Only react to calculator buttons
        if (!clicked.classList.contains("t1")) return;

        // If "=" is clicked → evaluate expression
        if (clicked.id === "calculate") {
            try {
                display.innerText = eval(display.innerText);
            } catch {
                display.innerText = "Error";
            }
            return;
        }

        // Otherwise append text of button (number or operator)
        display.innerText += clicked.innerText;
    });
});