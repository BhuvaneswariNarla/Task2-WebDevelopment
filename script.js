document.getElementById("submitBtn").addEventListener("click", validateForm);

function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const formMessage = document.getElementById("formMessage");

  if (name === "" || email === "" || message === "") {
    formMessage.style.color = "red";
    formMessage.textContent = "❌ Please fill in all fields!";
    return;
  }

  if (!email.includes("@")) {
    formMessage.style.color = "red";
    formMessage.textContent = "❌ Please enter a valid email!";
    return;
  }

  formMessage.style.color = "green";
  formMessage.textContent = "✅ Form submitted successfully!";

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}

document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  const todoInput = document.getElementById("todoInput");
  const todoList = document.getElementById("todoList");

  if (todoInput.value === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = todoInput.value;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = function () {
    todoList.removeChild(li);
  };

  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  todoInput.value = "";
}