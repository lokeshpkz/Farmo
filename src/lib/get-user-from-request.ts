import { type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { findUserById } from '@/lib/db';

const SECRET_KEY = process.env.JWT_SECRET || 'aimguard_F3xK9mL7vQ2tP6rW1nZ4yH8bE5cJ0uX9dR3sA6g';
const key = new TextEncoder().encode(SECRET_KEY);

export async function getUserFromRequest(request: NextRequest) {
    const token = request.cookies.get('authToken')?.value;
    if (!token) {
        return null;
    }

    try {
        const { payload } = await jwtVerify(token, key);
        if (typeof payload.userId !== 'string') {
            return null;
        }
        const user = await findUserById(payload.userId);
        return user;
    } catch (error) {
        return null;
    }
}
