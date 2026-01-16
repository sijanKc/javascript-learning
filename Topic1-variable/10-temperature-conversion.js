//Convert temperature from Celsius to Fahrenheit and vice versa.

// Ask the user for temperature
let temp = Number(prompt("Enter the temperature:"));

// Ask user which conversion they want
let choice = prompt("Convert to Celsius or Fahrenheit? (C/F)").toUpperCase();

if (isNaN(temp)) {
    alert("Please enter a valid number for temperature!");
} else {
    if (choice === "F") {
        // Celsius to Fahrenheit
        let fahrenheit = (temp * 9/5) + 32;
        alert(temp + "°C = " + fahrenheit.toFixed(2) + "°F");
    } else if (choice === "C") {
        // Fahrenheit to Celsius
        let celsius = (temp - 32) * 5/9;
        alert(temp + "°F = " + celsius.toFixed(2) + "°C");
    } else {
        alert("Invalid choice! Please enter C or F.");
    }
}

