console.log("Script 1 started");

// Ask the user for how many numbers the dice has

let numSides = parseInt(prompt("How many dice sides you want"));
let numDice = parseInt(prompt("How many numbers of dices do you want"));

//  Create  the roll the dice button

let button = document.getElementById("rollBtn");
let result = document.getElementById("result");

// Create the random numbers for the dice when clicked

button.addEventListener("click", function() {
    let randomNumber = Math.floor(Math.random() * 6) + 1;
    result.textContent = "Result " + randomNumber;
    let results = []

    // Ai use to create the for loop

    for (let i = 0; i < numDice; i++) {
        let oneRoll = results.push (Math.floor(Math.random() * numSides) + 1);
    result.textContent = "Result " + results.join(", ");
    };
});

// Create the array to store the number the user asked

// Make the user asked number appear on dice

// Make the dice extend to the user asked number




