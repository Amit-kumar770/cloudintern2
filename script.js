const STORAGE_KEY = 'cloud_user_database';

const messageBox = document.getElementById('messageBox');

function showMessage(text, type = 'info') {
  messageBox.textContent = text;
  messageBox.className = 'message-box';

  if (type === 'success') {
    messageBox.classList.add('success');
  } else if (type === 'error') {
    messageBox.classList.add('error');
  }
}

function getUsers() {
  const storedData = localStorage.getItem(STORAGE_KEY);
  return storedData ? JSON.parse(storedData) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function validateRegisterData(name, email, password) {
  if (!name.trim() || !email.trim() || !password.trim()) {
    return 'Please fill in all fields.';
  }

  if (name.trim().length < 3) {
    return 'Name must be at least 3 characters long.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return 'Please enter a valid email address.';
  }

  if (password.length < 6) {
    return 'Password must be at least 6 characters long.';
  }

  return '';
}

function checkDuplicateUser(email, name) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedName = name.trim().toLowerCase();

  return users.some(
    (user) =>
      user.email.toLowerCase() === normalizedEmail ||
      user.name.toLowerCase() === normalizedName
  );
}

function registerUser(event) {
  event.preventDefault();

  const fullName = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const validationError = validateRegisterData(fullName, email, password);
  if (validationError) {
    showMessage(validationError, 'error');
    return;
  }

  if (checkDuplicateUser(email, fullName)) {
    showMessage('Duplicate account found. Registration rejected.', 'error');
    return;
  }

  const users = getUsers();
  users.push({
    name: fullName.trim(),
    email: email.trim(),
    password: password,
  });

  saveUsers(users);
  showMessage('Registration successful. User saved to cloud database.', 'success');

  document.getElementById('registerForm').reset();
}

function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showMessage('Please enter both email and password.', 'error');
    return;
  }

  const users = getUsers();
  const matchingUser = users.find(
    (user) =>
      user.email.toLowerCase() === email.toLowerCase() &&
      user.password === password
  );

  if (matchingUser) {
    showMessage(`Welcome back, ${matchingUser.name}! Login successful.`, 'success');
  } else {
    showMessage('Invalid email or password. Please try again.', 'error');
  }

  document.getElementById('loginForm').reset();
}

document.getElementById('registerForm').addEventListener('submit', registerUser);
document.getElementById('loginForm').addEventListener('submit', loginUser);

if (!localStorage.getItem(STORAGE_KEY)) {
  saveUsers([
    { name: 'Admin User', email: 'admin@example.com', password: 'admin123' },
    { name: 'Test User', email: 'test@example.com', password: 'test123' }
  ]);
}
