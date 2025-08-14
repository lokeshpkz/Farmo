import { NextResponse, type NextRequest } from 'next/server';
import { getUserFromRequest } from '@/lib/get-user-from-request';
import { updateUserFarmingStatus } from '@/lib/db';

export async function POST(request: NextRequest) {
    const user = await getUserFromRequest(request);

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await updateUserFarmingStatus(user.id, false);

    return NextResponse.json({ message: 'Farming stopped' });
}
