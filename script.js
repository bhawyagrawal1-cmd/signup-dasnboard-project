// Function to hash password (SHA-256)
async function hashPassword(password) {
  const msgBuffer = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validation
  if (!username || !email || !password) {
    alert("All fields are required!");
    return;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert("Invalid email format!");
    return;
  }
  if (password.length < 6) {
    alert("Password must be at least 6 characters!");
    return;
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Save user in localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({ username, email, password: hashedPassword });
  localStorage.setItem("users", JSON.stringify(users));

  // Reset form
  document.getElementById("signupForm").reset();

  // Update dashboard
  displayUsers();
});

// Display users
function displayUsers() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const tbody = document.querySelector("#userTable tbody");
  tbody.innerHTML = "";

  users.forEach((user, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.username}</td>
      <td>${user.email}</td>
      <td>${user.password.substring(0, 15)}...</td>
      <td><button class="delete-btn" onclick="deleteUser(${index})">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

// Delete user
function deleteUser(index) {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  displayUsers();
}

// Show users when page loads
displayUsers();

