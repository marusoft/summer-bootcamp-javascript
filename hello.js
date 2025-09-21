// This is a single line comment in JS

// Display JavaScript expression
// console.log is a method used to display JavaScript expression.
// For example to display my name in JS
console.log("Alimi Kehinde");

// Data Types
console.log("===== DATA TYPES ======");
console.log("Data types are kinds of information we can store in JavaScript.");

console.log("===== 1. NUMBER DATA TYPES ======");

// 1. Number Data Type can be whole number, fractions, decimal numbers, integer e.t.c
console.log(33342462);
console.log(1 / 2);
console.log(3.142);
console.log(2);

console.log("===== 2. STRING DATA TYPE=====");
// 2. String Data types: Any character or information that is surrounded with single ('') or double (" ") quotation mark is a string.

// For example: "Hello", "Kehinde", 'Alaba', "This is a string", "Fareed", "Shafaau", "Richard", "34434", "2"
console.log("I am learning JavaScript");
console.log("The name of school is Marusoft Academy");

console.log("===== 3. Boolean DATA TYPE =====");
// 3. Boolean – for Yes/No (true or false), 0 / 1
// For Example
console.log(true);
console.log(false);

// Classwork work
// 1. What is console.log method
// 2. What are data types.
// 3. List all data types.
// 4. Use number data type to display your number.
// 5. Use JS to write long expression about yourself.
// 6. What are the value for boolean.

console.log("===== Variable =====");
// Variables are boxes that hold information.
// Variable are also containers for storing data(information).

console.log("===== How to create Variable =====");
// To create a variable in JavaScript, you can use the var, let, or const keyword.
// The var, let and const are special words for creating variables in JavaScript.
// To create a variable, you need to follow these steps:
// 1. Choose a name for your variable.
// 2. Use the var, let, or const keyword.
// 3. Assign a value to the variable using the = operator.
// For example:

// in camelcasing
let variableName = "Value";
// in PascalCasing
let VariableName = "Value";

var myName = "Alimi Kehinde";
let age = 25;
const school = "Marusoft Academy";
let isStudent = true;

console.log(myName);
console.log(age);
console.log(school);
console.log(isStudent);

console.log("===== Variable Naming Rules =====");
// 1. Variable names can contain letters, numbers, underscores, and dollar signs.
let myFavoriteColor = "Purple";
let my_favorite_car = "Tesla";

// 2. Variable names must start with a letter, underscore, or dollar sign.
let diameter = 10;
const _radius = 5;
let $myAge = 30;

// let #myHeight = "6ft"; // This will throw an error because variable names cannot start with a number or special character other than $ or _.

// 3. Variable names are case-sensitive.
let myFirstName = "Alimi";
let myfirstname = "Alimi"; // This is a different variable.

// 4. Avoid using reserved keywords as variable names.
// let let = "Hello"; // This will throw an error because 'let' is a reserved keyword in JavaScript.

console.log("===== Differences between var, let, and const =====");
// 1. var is function-scoped or globally-scoped, while let and const are block-scoped.
// 2. var can be re-declared and updated, while let can be updated but not re-declared in the same scope, and const cannot be re-declared or updated.

// 3. var is hoisted to the top of its scope, while let and const are not hoisted.

// 4. let (changeable), const (cannot change)
// Illustration: A variable created with the 'let' keyword can be given a new value whereas, a variable created with the 'const' keyword cannot be changed.
console.log("===== Variable Reassignment/Update =====");
let myBestTopic = "JavaScript";
console.log(myBestTopic);
myBestTopic = "Python";
console.log(myBestTopic);

// Example 2
let myAge = 25;
console.log(myAge);
let myNewAge = myAge + 5;
console.log(myNewAge);

// Illustration for const
const piValue = 3.142;
console.log(piValue);

// piValue = 3.14; // This will throw an error because piValue is a constant and cannot be changed.
// TypeError: Assignment to constant variable.

console.log("======= Arithmetic Operators ======");
// Arithmetic operators are used to perform mathematical operations on numbers.
// The common arithmetic operators are:
// +  Addition
// -  Subtraction
// *  Multiplication
// /  Division
// %  Modulus (Remainder)

console.log("=== Addition Operator Examples ===");
let a = 10;
let b = 5;
let c = a + b;
console.log(c);

console.log("=== Subtraction Operator Examples ===");
let d = a - b;
console.log(d); // 10 - 5 = 5

console.log("=== Multiplication Operator Examples ===");
let e = a * b;
console.log(e); // 10 * 5 = 50

console.log("=== Division Operator Examples ===");
let f = a / b;
console.log(f); // 10 / 5 = 2

console.log("=== Modulus Operator Examples ===");
let g = a % b;
console.log(g); // 10 % 5 = 0

console.log("Building Expressions");
let expression = ((a + b) * (c - d)) / (e % f);
console.log(expression);

console.log("=== Builtin Functions/Methods in JavaScript ===");
// Builtin functions/methods are pre-defined functions/methods in JavaScript that you can use to perform specific tasks.

// Common built-in functions include:
// 1. String Methods
// .length is used to return the number of characters in a string.

let myTechSchoolName = "Marusoft Academy";
console.log(myTechSchoolName.length); // 17

// .toUpperCase() is used to convert a string to uppercase.
console.log(myTechSchoolName.toUpperCase()); // MARUSOFT ACADEMY

// .toLowerCase() is used to convert a string to lowercase.
console.log(myTechSchoolName.toLowerCase()); // marusoft academy

// .trim() is used to remove whitespace from both ends of a string.
let myStringWithSpaces = "   Marusoft Academy!   ";
console.log(myStringWithSpaces.trim()); // "Marusoft Academy!"

// 2. Date Methods
let currentDate = new Date();
console.log(currentDate); // Get the current date and time
console.log(currentDate.getFullYear()); // Get the current year
console.log(currentDate.getMonth()); // Get the current month (0-11)
console.log(currentDate.getDate()); // Get the current day of the month

// 3. Number methods are used to perform operations on numbers.

// For example, to convert a string to a number, you can use the Number() function.
let myStringNumber = "42";
let myNumber = Number(myStringNumber);
console.log(myNumber); // 42

// Math methods
let specialNumber = 5.8; // nearest whole number

console.log(Math.round(specialNumber)); // 6 // nearest whole number/ integer

let myRandomNumber = Math.random(); // generates a random number between 0 and 1, meaning 1 is exclusive (not included)
console.log("Random Number:", myRandomNumber);

// Array: collections of items. Array can be represented with square brackets []. Each item in the array is separated by a comma and these items have a numbered position(index position) starting with zero. Meaning the first is index 0.

// Illustration
let myFavoriteFruits = ["Mango", "Orange", "Pineapple", "Banana", "Apple"];
console.log(myFavoriteFruits);
console.log(myFavoriteFruits.length); // 5
console.log(myFavoriteFruits[0]); // "Mango"
console.log(myFavoriteFruits[1]); // "Orange"
console.log(myFavoriteFruits[2]); // "Pineapple"
console.log(myFavoriteFruits[3]); // "Banana"
console.log(myFavoriteFruits[4]); // "Apple"

// Class work
// Create an array of your favorite places,
// Display the following places, length of the array, each item of the array

console.log("===== Conditional Statement in JS =====");
// Conditional statements are used to perform different actions based on different conditions.
// IF, ELSE IF, ELSE

// Illustration 1: IF

let isSunny = true;

if (isSunny) {
  console.log("It's a sunny day!");
}

// Illustration 2: ELSE IF

let isRainny = false;

// check
if (isRainny) {
  console.log("It's a rainny day!");
} else {
  console.log("It's not a rainny day!");
}

// class work
// create a variable named time and set it to the current time
// check if it's morning (12: 00a.m - 11:59 a.m), afternoon(12:00 p.m - 5:59 p.m), or evening(6:00 p.m - 11:59 p.m)

// Illustration 3: IF ELSE IF and ELSE
let time = new Date().getHours();
console.log("Current Time (Hour):", time);

if (time < 12) {
  console.log("Good morning!");
} else if (time < 18) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}

// Illustration 4:
let radiusOfCircle = 5;
const PI = Math.PI; // 3.142
const areaOfCircle = PI * radiusOfCircle * radiusOfCircle; // Area = πr²
console.log("Area of the circle:", areaOfCircle);

// Illustration 5: Calculate the perimeter of a rectangle
// perimeterOfRectangle = length + length + breadth + breadth

let lengthOfRectangle = 10;
let widthOfRectangle = 5;
const perimeterOfRectangle = 2 * (lengthOfRectangle + widthOfRectangle);
console.log("Perimeter of the rectangle:", perimeterOfRectangle);

// Illustration 6: Calculate the area of a triangle
// areaOfTriangle = 0.5 * base * height
// areaOfTriangle = 1/2 * base * height

let baseOfTriangle = 8;
let heightOfTriangle = 5;
const areaOfTriangle = 0.5 * baseOfTriangle * heightOfTriangle; // Area = 1/2 * base * height
console.log("Area of the triangle:", areaOfTriangle);

console.log("===== Function in JavaScript =====");
// Functions are blocks of code designed to perform a particular task.
// They are executed when "called" or "invoked".

// Illustration 1 Function: How to create a function in JavaScript
// Function can be created using the function keyword followed by a name, parentheses, and curly braces. The logic lives in the function body.

function greet() {
  // function body
}

// Illustration 2 Calling a Function: How to call a function in JavaScript
// To call a function, simply use its name followed by parentheses.
greet(); // Calling the function

// Illustration 3 Function Parameter and Argument: A parameter is a placeholder or temporal value while an Argument is the real value passed to the function.

function greetStudent(name) {
  // name is a parameter
  console.log("Hello, " + name + "!");
}

// Calling the function with an argument
greetStudent("Fareed"); // "Hello, Fareed!"
greetStudent("Richard"); // "Hello, Richard!"
greetStudent("Shafaau"); // "Hello, Shafaau!"

// Class work : Create a function named addition and subtraction to do basic arithmetics.

// Solution
function addition(a, b) {
  console.log("Addition Result:", a + b);
}
addition(5, 7);

function subtraction(a, b) {
  console.log("Subtraction Result:", a - b);
}
subtraction(10, 4);

// Assignment: Create a function to perform multiplication and division

console.log("==== Event Handling ====");
// Event handling is a crucial part of interactive web applications.
// It allows us to execute code in response to user actions.
// Event handling in JavaScript allows you to respond to user actions such as clicks, key presses, and mouse movements.

console.log("=== Type of Events ===");
console.log("1. Click");
console.log("2. Mouseover");
console.log("3. Keypress");

console.log("==== Accessing DOM Elements ====");
// 1. getElementById
// 2. getElementsByClassName
// 3. getElementsByTagName
// 4. querySelector
// 5. querySelectorAll

console.log("==== Event Listeners ====");
// Event listeners are functions that wait for a specific event to occur.
// They are added to DOM elements to respond to user interactions.
// .addEventListener("Type of event", "function to run")

// Example: Handling a button click event
document.getElementById("show-profile").addEventListener("click", function () {
  alert("Button was clicked!");
});

// console.log("===== JavaScript in Browser =====");
// JavaScript can be run in a web browser, allowing for interactive web pages.
//  Browser methods
// 1. alert()
// 2. prompt()
// 3. confirm()
