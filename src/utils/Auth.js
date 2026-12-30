
const USERS_KEY = "infosoft_users";
const SESSION_KEY = "infosoft_current_user";

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function registerUser(name, email, password) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some(user => user.email === normalizedEmail)) {
    return {
      success: false,
      message: "Email already registered. Please login."
    };
  }

  users.push({
    name: name.trim(),
    email: normalizedEmail,
    password
  });

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true };
}

export function loginUser(email, password) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const user = users.find(
    item =>
      item.email === normalizedEmail &&
      item.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password. Please check your details."
    };
  }

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      name: user.name,
      email: user.email
    })
  );

  return { success: true };
}

export function isLoggedIn() {
  return Boolean(localStorage.getItem(SESSION_KEY));
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}
