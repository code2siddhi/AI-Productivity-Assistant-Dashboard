// User storage utilities for localStorage

const USERS_KEY = 'registeredUsers';

export const saveUser = (userData) => {
  const users = getUsers();
  const newUser = {
    ...userData,
    id: Date.now(),
    registeredAt: new Date().toISOString()
  };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return newUser;
};

export const updateUserPassword = (email, newPassword) => {
  const users = getUsers();
  const updatedUsers = users.map(user => 
    user.email.toLowerCase() === email.toLowerCase() 
      ? { ...user, password: newPassword, passwordUpdatedAt: new Date().toISOString() }
      : user
  );
  localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  return updatedUsers.find(user => user.email.toLowerCase() === email.toLowerCase());
};

export const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find(user => user.email.toLowerCase() === email.toLowerCase());
};

export const validateUser = (email, password) => {
  const user = findUserByEmail(email);
  if (!user) {
    return { success: false, error: 'This email is not registered. Please create an account first.' };
  }
  if (user.password !== password) {
    return { success: false, error: 'Invalid password. Please try again.' };
  }
  return { success: true, user };
};