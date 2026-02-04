let form = document.getElementById("registerForm");

let users = JSON.parse(localStorage.getItem("users")) || [];

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  users.push(user);

  localStorage.setItem("users", JSON.stringify(users));
  alert("User registered successfully!");
  form.reset();
});