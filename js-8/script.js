let usersDiv = document.getElementById("users");

fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }
    return response.json();
  })
  .then(users => {
    users.forEach(user => {
      let div = document.createElement("div");
      div.className = "user";

      div.innerHTML = `
        <h3>${user.name}</h3>
        <p>📧 Email: ${user.email}</p>
        <p>🏙️ City: ${user.address.city}</p>
        <p>🏢 Company: ${user.company.name}</p>
      `;

      usersDiv.appendChild(div);
    });
  })
  .catch(error => {
    usersDiv.innerHTML =
      `<p class="error">${error.message}</p>`;
  });
