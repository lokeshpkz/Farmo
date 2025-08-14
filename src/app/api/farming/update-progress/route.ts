import { NextResponse, type NextRequest } from 'next/server';
import { updateFarmingProgress } from '@/lib/farming-service';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userId, successCount, failCount, earnedCredits } = body;

        if (!userId || typeof successCount !== 'number' || typeof failCount !== 'number' || typeof earnedCredits !== 'number') {
            return NextResponse.json({ 
                error: 'Invalid data. Required: userId, successCount, failCount, earnedCredits' 
            }, { status: 400 });
        }

        const updatedUser = await updateFarmingProgress(userId, successCount, failCount, earnedCredits);
        
        if (!updatedUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ 
            message: 'Farming progress updated successfully',
            tracking: updatedUser.tracking
        });
    } catch (error) {
        console.error('Error updating farming progress:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
