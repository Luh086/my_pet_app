import AsyncStorage from '@react-native-async-storage/async-storage';

export type User = {
  id: string;
  email: string;
  password: string;
  createdAt: string;
};

const USERS_KEY = 'users_v1';

async function loadUsers(): Promise<User[]> {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as User[];
  } catch {
    return [];
  }
}

async function saveUsers(users: User[]): Promise<void> {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  const users = await loadUsers();
  const target = email.trim().toLowerCase();
  return users.find(u => u.email.toLowerCase() === target);
}

export async function addUser(user: User): Promise<void> {
  const users = await loadUsers();
  const exists = users.some(u => u.email.toLowerCase() === user.email.toLowerCase());
  if (exists) {
    throw new Error('E-mail já cadastrado');
  }
  users.push(user);
  await saveUsers(users);
}

export async function validateCredentials(email: string, password: string): Promise<User | null> {
  const user = await findUserByEmail(email);
  if (!user) return null;
  if (user.password !== password) return null;
  return user;
}
