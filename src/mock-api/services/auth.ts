import {
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import { DEMO_CREDENTIALS, FREELANCER_DEMO_CREDENTIALS, ADMIN_DEMO_CREDENTIALS, mockUsers } from "../data";
import type { AuthSession, LoginCredentials, RegisterData, User } from "@/types";

export async function login(
  credentials: LoginCredentials
): Promise<AuthSession> {
  await simulateDelay();

  const isDemoLogin =
    credentials.email === DEMO_CREDENTIALS.email &&
    credentials.password === DEMO_CREDENTIALS.password;

  const isFreelancerDemo =
    credentials.email === FREELANCER_DEMO_CREDENTIALS.email &&
    credentials.password === FREELANCER_DEMO_CREDENTIALS.password;

  const isAdminDemo =
    credentials.email === ADMIN_DEMO_CREDENTIALS.email &&
    credentials.password === ADMIN_DEMO_CREDENTIALS.password;

  const user = mockUsers.find((u) => u.email === credentials.email);

  if (!user || (!isDemoLogin && !isFreelancerDemo && !isAdminDemo && credentials.password.length < 6)) {
    throw new MockApiError("Invalid email or password", 401);
  }

  return {
    user,
    token: `mock-token-${user.id}`,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}

export async function register(data: RegisterData): Promise<AuthSession> {
  await simulateDelay();

  const existing = mockUsers.find((u) => u.email === data.email);
  if (existing) {
    throw new MockApiError("Email already registered", 409);
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    role: data.role,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  mockUsers.push(newUser);

  return {
    user: newUser,
    token: `mock-token-${newUser.id}`,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}

export async function getCurrentUser(userId: string): Promise<User> {
  await simulateDelay(200);
  const user = mockUsers.find((u) => u.id === userId);
  if (!user) throw new MockApiError("User not found", 404);
  return user;
}

export async function getUsers(page = 1, limit = 10) {
  await simulateDelay(200);
  return paginate(mockUsers, page, limit);
}
