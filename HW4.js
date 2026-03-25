
// JavaScript Foundations Coding Assignment //

//#region Set 1: Basic Rules and Data Types

    // Exercise 1: Formatting and Naming (Code Correction)

    console.log("Exercise #1");
    var thisIsANewVariable = 10;
    if ( thisIsANewVariable == 10 ) {
        console.log("thisIsANewVariable =", thisIsANewVariable);
    }
   
    // Exercise 2: Defining Core Data Types (Coding)

    let newString = `I am a string that uses backticks!`;
    let newNumber = 3.141592654;
    let newBool = true;

    // Exercise 3: Single-Line Comments (Coding)

    // This line of code assigns the integer value 95 to a variable named currentScore
    let currentScore = 95;
    
    // Exercise 4: Equality Comparison (Coding)

    console.log("Exercise #4");
    let stringHundred = `100`;
    let numberHundred = 100;

    console.log(`stringHundred == numberHundred`);
    console.log(stringHundred == numberHundred);
    console.log(`stringHundred === numberHundred`);
    console.log(stringHundred === numberHundred);

//#endregion

//#region Section 2: Conditionals and Control Flow

    // Exercise 5: Ternary Operator (Coding)

    console.log("Exercise #5");
    let isWeekend = false;
    let schedule;

    isWeekend == true ? schedule = `Day Off` : schedule = `Work Day`;
    console.log(schedule);

    // Exercise 6: If/Else Structure (Coding)

    console.log("Exercise #6");
    let userAge = 16;
    if (userAge >= 18){
        console.log(`Access Granted`);
    }
    else{
        console.log(`Access Denied`);
    }

    // Exercise 7: Logical AND Operator (Coding)

    console.log("Exercise #7");
    let hasPermission = true;
    let itemCount = 3;
    if (hasPermission == true && itemCount < 5){
        console.log(`Ready to Process`);
    }

    // Exercise 8: For Loop (Coding)

    console.log("Exercise #8");
    for(let iterator = 1; iterator < 6; iterator++){
        console.log(iterator);
    }

    // Exercise 9: Loop Control (Coding)

    console.log("Exercise #9");
    for(let number = 0; number < 9; number++){
        console.log(number);
        if(number == 7){
            console.log("number = 7. Terminating loop...");
            break;
        }
    }

    // Exercise 10: Ensuring Execution (Coding)

    console.log("Exercise #10");
    let counter = 10;
    do {
        counter++;
        console.log(`Running once`);
    } while (counter < 11);

//#endregion

//#region Section 3: Functions and Data Structures

    // Exercise 11: Function Definition (Coding)

    console.log("Exercise #11");
    const calculateArea = function(width,height){
        return width * height;
    }

    let resultArea = calculateArea(5,10);
    console.log("Area is", resultArea);

    // Exercise 12: Array Manipulation (Coding)

    console.log("Exercise #12");
    var fruitList = ['Apple', 'Banana'];

    console.log("Initial: ", fruitList);
    fruitList.push('Grape');
    fruitList.shift();
    console.log("Index of 'Banana' after shift:", fruitList.indexOf('Banana', 0));
    console.log("Final: ", fruitList);

    // Exercise 13: Array Copying (Coding)

    console.log("Exercise #13");
    let originalData = [1,2,3];
    var clonedData = originalData.slice();

    console.log("Original: " , originalData);
    console.log("Clone: " , clonedData);

    /*
    slice creates a new array with the same contents as the original.
    We should be careful using this if we are slicing from a huge array if we don't want to use too much space or
    if we want to alter both arrays it could be tricky now with two differing names
    */
    
    // Exercise 14: Object Constructor (Coding)

    function Animal(species, sound) {
        this.species = species;
        this.sound = sound;
    }
    
    // Exercise 15: Object Instantiation (Coding)

    console.log("Exercise #15");
    var dog = new Animal("Canine", "Woof");
    var cat = new Animal("Feline", "Meow");

    var animalArray = [dog, cat];

    console.log(animalArray);
