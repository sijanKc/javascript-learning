// Prompt weight and height, calculate BMI and categorize as underweight, normal, overweight, obese.

// Prompt user for weight (kg) and height (meters)
let weight = Number(prompt("Enter your weight in kg:"));
let height = Number(prompt("Enter your height in meters:"));

// Check for valid input
if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    alert("Please enter valid positive numbers for weight and height!");
} else {
    // Calculate BMI
    let bmi = weight / (height * height);
    
    // Categorize BMI
    let category = "";
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    // Display result
    alert("Your BMI is: " + bmi.toFixed(2) + "\nCategory: " + category);
}
