import type { StoredCredentials } from '@repo/types';

export const storedCredentials: StoredCredentials[] = [
  {
    email: 'user@example.com',
    password: 'password123',
    user: {
      id: '1',
      email: 'user@example.com',
      name: 'John Doe',
      role: 'user',
      jurisdiction: 'en',
    },
  },
  {
    email: 'admin@example.com',
    password: 'admin123',
    user: {
      id: '2',
      email: 'admin@example.com',
      name: 'Admin User',
      role: 'admin',
      jurisdiction: 'en',
    },
  },
  {
    email: 'canada@example.com',
    password: 'canada123',
    user: {
      id: '3',
      email: 'canada@example.com',
      name: 'Canadian User',
      role: 'user',
      jurisdiction: 'ca',
    },
  },
];

export const validateCredentials = (
  email: string,
  password: string
): StoredCredentials | null => {
  const found = storedCredentials.find(
    (cred) => cred.email === email && cred.password === password
  );
  return found || null;
};
