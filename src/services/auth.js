const USERS_KEY = 'app_users';
const CURRENT_KEY = 'app_current';

export function getUsers() {
  const s = localStorage.getItem(USERS_KEY);
  return s ? JSON.parse(s) : [];
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function register(user) {
  const users = getUsers();
  if (users.find(u => u.email === user.email)) {
    throw new Error('Email already registered');
  }
  users.push(user);
  saveUsers(users);
  localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
  return user;
}

export function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) throw new Error('Invalid credentials');
  localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem(CURRENT_KEY);
}

export function getCurrentUser() {
  const s = localStorage.getItem(CURRENT_KEY);
  return s ? JSON.parse(s) : null;
}

export function updateProfile(updated) {
  const users = getUsers().map(u => (u.email === updated.email ? updated : u));
  saveUsers(users);
  localStorage.setItem(CURRENT_KEY, JSON.stringify(updated));
  return updated;
}
