// let fruits = ["Apple", "Banana", "Mango"];

// fruits.push("Orange");
// console.log(fruits);
// fruits.pop();
// console.log(fruits);
// fruits.unshift("Grapes");
// console.log(fruits);
// fruits.shift();
// console.log(fruits);
// fruits.splice(1, 1, "Pineapple");
// console.log(fruits);
// let newFruits = fruits.slice(1, 3);
// console.log(newFruits);
// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }
// fruits.forEach(function(fruit) {
//     if (fruit = "Banana") {
//         console.log(fruit + " is my favorite fruit!");
//     }
//     else {
//         console.log(fruit+ " is good too.");
//     }
// });
// let upperFruits = fruits.map(fruit => fruit.toUpperCase());
// console.log(upperFruits);

// let student = {
//   name: "Bikash",
//   age: 21,
//   city: "Berhampur"
// };
// console.log(student.name);
// console.log(student["city"]);
// student.age = 22;
// console.log(student);
// student["city"] = "Bhubaneswar";
// console.log(student);
// student.course = "AIML";
// console.log(student);

// let students = [
//   { name: "Amit", marks: 78 },
//   { name: "Rohit", marks: 45 },
//   { name: "Sneha", marks: 92 },
//   { name: "Pooja", marks: 60 }
// ];

// students.forEach(function(student) {
//   if (student.marks >= 50) {
//     console.log(student.name + " : Pass ✅");
//   } else {
//     console.log(student.name + " : Fail ❌");
//   }
// });

// function printEven(numbers) {
//   numbers.forEach(num => {
//     if (num % 2 === 0) {
//       console.log(num);
//     }
//   });
// }

// printEven([1, 2, 3, 4, 5, 6]);

// function greet(name) {
//   return "Hello " + name;
// }

// console.log(greet("Bikash"));


// let i = 10;

// do {
//   console.log("Value:", i);
//   i++;
// } while (i < 5);

// let i = 1;

// while (i <= 5) {
//   console.log("Number:", i);
//   i++;
// }

// for (let i = 1; i <= 5; i++) {
//   console.log("Count:", i);
// }

// let day = prompt("Enter a number (1-7) to get the corresponding day of the week: ");
// day = parseInt(day);5

// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Saturday");
//     break;
//   case 7:
//     console.log("Sunday");
//     break;
//   default:
//     console.log("Invalid day");
// }

// function greet(name = "Guest") {
//   return `Hello ${name}`;
// }

// console.log(greet("Bikash"));
// console.log(greet());

// function sum(...numbers) {
//   let total = 0;
//   for (let num of numbers) {
//     total += num;
//   }
//   return total;
// }

// console.log(sum(10, 20, 30, 40));



// let p = document.getElementById("para");
// p.textContent = "Hello World!";
// console.log(p);
// let heading = document.querySelector(".title");
// console.log(heading);
// let items = document.querySelectorAll(".info");

// items.forEach(item => {
//   console.log(item.textContent = "Updated Text");
// });
// document.getElementById("msg").textContent = "Hello Bikash!";
// document.getElementById("box").innerHTML = "<b>Bold Text</b>";
