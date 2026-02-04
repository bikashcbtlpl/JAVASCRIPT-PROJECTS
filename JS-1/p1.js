// Create a program that stores your name, age, and city in variables and logs them to the console.
// let Name = "Bikash";
// let age = 21;
// let city = "Berhampur";
// console.log("Name: " + Name);
// console.log("Age: " + age);
// console.log("City: " + city);

// Build a grading system where a user enters marks, and the program outputs the grade (A, B, C, D, F).
// let marks = prompt("Enter your marks (0-100): ");
// marks = parseInt(marks);

// if (marks >= 90) {
//     console.log("Grade: A");
// } else if (marks >= 75) {
//     console.log("Grade: B");
// } else if (marks >= 60) {
//     console.log("Grade: C");
// } else if (marks >= 50) {
//     console.log("Grade: D");
// } else {
//     console.log("Grade: F");
// }

// Write a function to calculate the factorial of a given number using a loop.
// function factorial(n) {
//     let result = 1;
//     for (let i = 1; i <= n; i++) {
//         result *= i;
//     }
//     return result;
// }
// let number = prompt("Enter a number to calculate its factorial: ");
// number = parseInt(number); 
// console.log("Factorial of " + number + " is: " + factorial(number));

// Create an array of student objects, each with a name and score. Write a function to find the highest scorer.
// let students = [
//     { name: "Alice", score: 85 },
//     { name: "Bob", score: 92 },
//     { name: "Charlie", score: 78 },
//     { name: "David", score: 95 }
// ];
// function findHighestScorer(students) {
//     let highestScorer = students[0];
//     for (let i = 1; i < students.length; i++) {
//         if (students[i].score > highestScorer.score) {
//             highestScorer = students[i];
//         }
//     }
//     return highestScorer;
// }
// console.log("Highest Scorer: " + findHighestScorer(students).name + " with score " + findHighestScorer(students).score);

// Create an object and use destructuring to extract values. Use spread operator to merge two arrays.
// let person = {
//     name: "Bikash",
//     age: 21,
// };

// const { name, age} = person;
// console.log(`My Name is  ${name}, My Age is ${age}`);

// let array1 = [1, 2, 3];
// let array2 = [4, 5, 6];
// let mergedArray = [...array1, ...array2];
// console.log("Merged Array:", mergedArray);