let userImg = document.getElementById("userImg");
let userName = document.getElementById("userName");
let userAge = document.getElementById("userAge");
let btn = document.getElementById("newUser");

async function fetchUser() {
  try {
    userName.textContent = "Loading...";
    userAge.textContent = "";

    let response = await axios.get("https://randomuser.me/api/");
    let user = response.data.results[0];

    userImg.src = user.picture.large;
    userName.textContent =
      `${user.name.first} ${user.name.last}`;
    userAge.textContent = `Age: ${user.dob.age}`;
  } catch (error) {
    userName.textContent = "Failed to load user";
  }
}

fetchUser();

btn.addEventListener("click", fetchUser);