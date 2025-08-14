import { LoginForm } from "@/components/auth/login-form";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | Farmo',
  description: 'Login to your Farmo account.',
};

export default function LoginPage() {
  return <LoginForm />;
}
