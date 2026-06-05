const API_URL = "http://127.0.0.1:8000";

// Fetch users
async function loadUsers() {
  const res = await fetch(`${API_URL}/users`);
  const data = await res.json();

  const list = document.getElementById("userList");
  list.innerHTML = "";

  data.forEach(user => {
    const li = document.createElement("li");
    li.textContent = `${user.name} (${user.email})`;
    list.appendChild(li);
  });
}

// Add user
async function addUser() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  await fetch(`${API_URL}/users?name=${name}&email=${email}`, {
    method: "POST"
  });

  loadUsers(); // refresh list
}

// Load users on page load
loadUsers();