import { NextResponse, type NextRequest } from 'next/server';
import { getUserFromRequest } from '@/lib/get-user-from-request';
import { updateUserTokens } from '@/lib/db';
import { tokenUpdateSchema } from '@/lib/schemas';

export async function POST(request: NextRequest) {
    const user = await getUserFromRequest(request);

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = tokenUpdateSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json({ error: validatedData.error.flatten().fieldErrors }, { status: 400 });
    }

    await updateUserTokens(user.id, validatedData.data);
    
    return NextResponse.json({ message: 'Tokens updated successfully' });
}
