//Prompt the user for two numbers, perform addition, subtraction, multiplication, and division, and display results.
let firstNum = parseInt(prompt("Enter first number:"));
let secondNum = parseInt(prompt("Enter second number:"));
let operator = prompt("Enter operator:");

if (operator == "+")
    alert(firstNum+secondNum);
if (operator == "-")
    alert(firstNum-secondNum);
if (operator == "*")
    alert(firstNum*secondNum);
if (operator == "/")
    alert(firstNum/secondNum);