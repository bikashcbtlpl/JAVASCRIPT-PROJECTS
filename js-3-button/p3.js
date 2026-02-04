// function changeText() {
//   document.getElementById("text").textContent = "Text changed!";
// }

// Build a color changer where clicking a button changes the background color of the page.

// let button = document.getElementById("btn");

// button.addEventListener("mouseover", function () {
//   document.body.style.backgroundColor = "lightblue";
// });

// Build a to-do list where users can add and remove tasks dynamically.

let form = document.getElementById("myForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    console.log(email);
    
    document.getElementById("email").value = "";
});