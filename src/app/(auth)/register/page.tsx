import { RegisterForm } from "@/components/auth/register-form";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Register | Farmo',
  description: 'Create a new Farmo account.',
};

export default function RegisterPage() {
  return <RegisterForm />;
}
