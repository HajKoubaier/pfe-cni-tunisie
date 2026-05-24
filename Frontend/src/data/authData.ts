import { User } from '../../types';

export const ROLE_CREDENTIALS: Record<string, { email: string; password: string }> = {
  admin: { email: 'admin@cni.tn', password: 'admin123' },
};

export const demoUsers: (User & { password?: string })[] = [
  {
    id: 'admin-1',
    email: 'admin@cni.tn',
    password: 'admin123',
    fullName: 'Administrateur CNI',
    role: 'admin',
    status: 'approved',
    joinedDate: '01/01/2026'
  }
];

