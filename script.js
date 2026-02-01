const display = document.getElementById('display');

// Append numbers or operators to the display
function appendValue(input) {
    // Prevent starting with an operator (except minus)
    if (display.value === "" && ['+', '*', '/', '%', '^'].includes(input)) return;
    
    display.value += input;
}

// Clear the entire display
function clearDisplay() {
    display.value = "";
}

// Remove the last character (Backspace)
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        // We replace any visually nice symbols with JS-friendly ones before evaluating
        let expression = display.value;
        
        // Handle basic calculation
        let result = eval(expression);
        
        // Check for division by zero or invalid math
        if (result === Infinity || isNaN(result)) {
            display.value = "Error";
        } else {
            // Round to 8 decimal places to prevent long floats
            display.value = Number(result.toFixed(8)).toString();
        }
    } catch (error) {
        display.value = "Error";
    }
}

// Optional: Keyboard Support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9]/.test(key)) appendValue(key);
    if (['+', '-', '*', '/'].includes(key)) appendValue(key);
    if (key === 'Enter' || key === '=') calculate();
    if (key === 'Backspace') backspace();
    if (key === 'Escape') clearDisplay();
});