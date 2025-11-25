
// 1. Declare a global variable age and assign a value to it
let age = 25;

// 2. Create a function displayAge that logs the value of age
function displayAge() {
    console.log("Current age is: " + age);
}

// 3. Create a second function changeAge, which changes the value of age
function changeAge(newAge) {
    age = newAge;
    console.log("Age updated within function to: " + age);
}

// 4. Call displayAge and changeAge and check how the value of age is updated.
console.log("--- Execution Log ---");
displayAge(); // Initial call
changeAge(30); // Call changeAge to update the global variable
displayAge(); // Call displayAge again to see the updated global value
console.log("--- End of Execution Log ---");

