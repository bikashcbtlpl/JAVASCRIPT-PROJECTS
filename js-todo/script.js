let Btn = document.getElementById("Btn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

Btn.addEventListener("click", function () {
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");
  li.textContent = taskText;

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete task";

  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
});
