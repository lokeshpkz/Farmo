import { NextResponse } from 'next/server';
import { createUser } from '@/lib/db';
import { registerSchema } from '@/lib/schemas';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = registerSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json({ error: validatedData.error.flatten().fieldErrors }, { status: 400 });
    }

    const { username, email, password } = validatedData.data;

    const newUser = await createUser({ username, email, password });
    
    // Don't send back password hash
    const { passwordHash, ...safeUserAuth } = newUser.auth;
    const safeUser = { ...newUser, auth: safeUserAuth };
    
    return NextResponse.json(safeUser, { status: 201 });
  } catch (error: any) {
    if (error.message.includes('already exists')) {
        return NextResponse.json({ error: error.message }, { status: 409 });
    }
    return NextResponse.json({ error: 'An error occurred during registration.' }, { status: 500 });
  }
}
