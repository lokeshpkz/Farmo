import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

export const registerSchema = z.object({
  username: z.string().min(3, { message: 'Username must be at least 3 characters long' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters long' }),
});

export const tokenUpdateSchema = z.object({
  cookie: z.string().min(1, { message: 'Cookie is required' }),
  xsrfToken: z.string().min(1, { message: 'XSRF Token is required' }),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type TokenUpdateFormData = z.infer<typeof tokenUpdateSchema>;
