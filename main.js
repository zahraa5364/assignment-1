// Qs1 Convert the string "123" to a number and add 7.
let num = Number("123");
let result = num + 7
console.log(sum);


//Qs2  Check if the given variable is falsy and return "Invalid" if it is.
let number = 0;
if (number){
    console.log("Valid");
}
else {
    console.log("invalid");
} 


//Qs3   Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
for (let i=0 ; i<10 ; i++){
    if (i % 2 == 0){
        continue;
    }
    console.log(i);
}


//Qs4   Create an array of numbers and return only the even numbers using filter method.
// const arr = [1,2,3,4,5];
// const x = arr.filter((ele)=>{
//     return ele % 2 == 0
// })
// console.log(x);


//Qs5    Use the spread operator to merge two arrays, then return the merged array.
// const arr1 = [1,2,3];
// const arr2 = [4,5,6];
// const merged = [...arr1,...arr2];
// console.log(merged);


//Qs6     Use a switch statement to return the day of the week given a number
const daynumber = 2;
switch (daynumber){
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("Tuesday");
        break; 
    case 4:
        console.log("wednesday");
        break;  
    case 5:
        console.log("thursday");
        break;
    case 6:
        console.log("friday");
        break;
    case 7:
        console.log("saturday");
        break;
    default:
        console.log("invalid value");
        break;                 
}


// Qs7    Create an array of strings and return their lengths using map method
const arr = ["a", "ab", "abc"];
const x = arr.map((ele) => {
    return ele.length
})
console.log(x);



//Qs8     Write a function that checks if a number is divisible by 3 and 5.
function divisible (num){
    if (num % 3 == 0 && num % 5 ==0){
        console.log("Divisible by both");
    }
    else {
        console.log("not divisible")
    }
}
divisible(15) 



//Qs9     Write a function using arrow syntax to return the square of a number
const square = (num) => {
    return num**2
}
console.log(square(5));


//Qs10      .Write a function that destructures an object to extract values and returns a formatted string.
const person = {
    name : "john",
    age : 25
};
function formatPerson ({name,age}){
    console.log(`${name} is ${age} years old`)
}
formatPerson(person);


//Qs11      Write a function that accepts multiple parameters (two or more) and returns their sum.
function sum (num1 , num2 , num3 , num4 , num5){
    console.log (num1 + num2 + num3 + num4 + num5);
}
sum(1,2,3,4,5)


// Qs12   Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.


// Qs13     Write a function to find the largest number in an array.
const arr1 =[1, 3, 7, 2, 4]
function findLargest(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(findLargest(arr1));


//Qs14    Write a function that takes an object and returns an array containing only its keys.
function getKeys(obj) {
    return Object.keys(obj);
}
const person2 = { 
    name: "John", 
    age: 30
};
console.log(getKeys(person)); 


//Qs15        Write a function that splits a string into an array of words based on spaces.
function splitWords(str) {
    return str.split(" ");
}

const sentence = "The quick brown fox";
console.log(splitWords(sentence)); 



//-----------------------------------------------------------------------------------------------------------------------------------

//What is the difference between forEach and for...of? When would you use each?
// 1- forEach :
//  What it is: A method available on arrays that executes a provided callback function once for each element.
// 2- for of :
//  A loop that iterates over iterable objects  ----> value


//What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
// 1- hoisting : 
// behavior of moving declarations (variables and functions) to the top of their scope before code execution.

greet();
function greet() {
  console.log("Hello!");    // function hoisting 
}

// 2- temporal dead zone (TDZ):
//The TDZ is the period between the start of a block and the point where a let or const variable is declared and initialized.
{
    console.log(x); // Cannot access 'x' before initialization
    let x = 20; // TDZ ends here
    console.log(x); // 20
}


//What are the main differences between == and ===?
// 1- == :
// Compares values only, after type coercion if needed.
// 2- === :
// Compares both value and type , No type coercion is done.


//Explain how try-catch works and why it is important in async operations.
// is used to handle runtime errors gracefully without stopping the execution of the program.

// What’s the difference between type conversion and coercion? Provide examples of each.
// 1- type conversion : The programmer manually converts a value from one type to another using built-in functions or operators.
let str = "123";
let n = Number(str);   
console.log(num);        
console.log(typeof num); 

// 2- type coersion : JavaScript automatically converts a value from one type to another behind the scenes when performing operations.
let res = "5" + 2;  
console.log(res);
console.log(typeof res); 



