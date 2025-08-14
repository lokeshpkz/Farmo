import { NextResponse, type NextRequest } from 'next/server';
import { updateUserSessionData } from '@/lib/farming-service';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userId, cookie, xsrfToken } = body;

        if (!userId || !cookie || !xsrfToken) {
            return NextResponse.json({ 
                error: 'Invalid data. Required: userId, cookie, xsrfToken' 
            }, { status: 400 });
        }

        const updatedUser = await updateUserSessionData(userId, cookie, xsrfToken);
        
        if (!updatedUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ 
            message: 'Session data updated successfully'
        });
    } catch (error) {
        console.error('Error updating session data:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
