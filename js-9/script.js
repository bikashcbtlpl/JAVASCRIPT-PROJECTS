let usersDiv = document.getElementById("users");

async function fetchUsers() {
  try {
    // API call using Axios
    let response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );

    let users = response.data; // Axios auto parses JSON

    users.forEach(user => {
      let div = document.createElement("div");
      div.className = "user";

      div.innerHTML = `
        <h3>${user.name}</h3>
        <p>📧 Email: ${user.email}</p>
        <p>🏙️ City: ${user.address.city}</p>
        <p>💼 Company: ${user.company.name}</p>
      `;

      usersDiv.appendChild(div);
    });

  } catch (error) {
    usersDiv.innerHTML =
      `<p class="error">Failed to load users</p>`;
  }
}

// Call function
fetchUsers();