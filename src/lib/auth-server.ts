// Auth utility functions for server-side authentication
// This is a simplified implementation for demo purposes
// In production, integrate with your preferred auth provider

export interface Session {
  user: {
    id: string;
    name: string;
    email: string;
    role: "admin" | "customer";
  };
  expires: string;
}

// Mock session store (replace with database in production)
const sessions = new Map<string, Session>();

export async function createSession(user: Session["user"], expiresInDays: number = 7): Promise<string> {
  const sessionToken = crypto.randomUUID();
  const expires = new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000).toISOString();
  
  sessions.set(sessionToken, {
    user,
    expires,
  });
  
  return sessionToken;
}

export async function getSession(token: string): Promise<Session | null> {
  const session = sessions.get(token);
  if (!session || new Date(session.expires) < new Date()) {
    sessions.delete(token);
    return null;
  }
  return session;
}

export async function deleteSession(token: string): Promise<void> {
  sessions.delete(token);
}

// Mock users (replace with database in production)
export const mockUsers = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    password: "password", // In production, use hashed passwords
    role: "admin" as const,
  },
  {
    id: "2",
    name: "Customer User",
    email: "user@example.com",
    password: "password",
    role: "customer" as const,
  },
];

export async function authenticateUser(email: string, password: string) {
  const user = mockUsers.find((u) => u.email === email && u.password === password);
  if (!user) {
    return null;
  }
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export async function registerUser(name: string, email: string, password: string, role: "admin" | "customer") {
  const existingUser = mockUsers.find((u) => u.email === email);
  if (existingUser) {
    throw new Error("Email already registered");
  }
  
  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    password, // In production, hash this
    role,
  };
  
  mockUsers.push(newUser);
  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
}
