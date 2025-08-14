import { NextResponse, type NextRequest } from 'next/server';
import { getUserFromRequest } from '@/lib/get-user-from-request';
import { getUserCredits } from '@/lib/db';

export async function GET(request: NextRequest) {
    const user = await getUserFromRequest(request);

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Get current user data from MongoDB (no automatic updates)
    const userData = await getUserCredits(user.id);
    if (!userData) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { passwordHash, ...safeAuth } = userData.auth;
    const responseData = {
        tracking: userData.tracking,
        farmingStarted: safeAuth.farmingStarted
    }

    return NextResponse.json(responseData);
}
