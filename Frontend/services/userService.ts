import { User } from '../types';

const API_BASE_URL = 'http://localhost:3005/api';

export interface UserWithPassword extends User {
  password?: string;
}

export const userService = {

  async login(email: string, password: string): Promise<User | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) return null;
      const data = await response.json();
      // Normalize MongoDB _id to id
      return { ...data.user, id: data.user?._id || data.user?.id };
    } catch (error) {
      console.warn('userService.login: Backend unavailable, using local fallback.');
      return null;
    }
  },

  async getUsers(): Promise<UserWithPassword[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (!response.ok) return [];
      const data = await response.json();
      return data.map((u: any) => ({ ...u, id: u._id || u.id }));
    } catch (error) {
      console.warn('userService.getUsers: Backend unavailable.');
      return [];
    }
  },

  async createUser(user: UserWithPassword): Promise<UserWithPassword | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Erreur création');
      }
      const data = await response.json();
      const userData = data.user || data;
      return { ...userData, id: userData._id || userData.id };
    } catch (error: any) {
      throw error;
    }
  },

  async updateUser(user: UserWithPassword): Promise<UserWithPassword | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...user, _id: user.id }),
      });
      if (!response.ok) return null;
      const data = await response.json();
      const userData = data.user || data;
      return { ...userData, id: userData._id || userData.id };
    } catch (error) {
      return null;
    }
  },

  async deleteUser(id: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, { method: 'DELETE' });
      return response.ok;
    } catch (error) {
      return false;
    }
  }
};
