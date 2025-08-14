import { NextResponse, type NextRequest } from 'next/server';
import { getUserFromRequest } from '@/lib/get-user-from-request';
import { getStoreInfo } from '@/lib/store-service';

export async function GET(request: NextRequest) {
    try {
        // Get authenticated user
        const user = await getUserFromRequest(request);
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Check if user has cookie
        if (!user.auth.cookie) {
            return NextResponse.json({ 
                error: 'No cookie found. Please update your tokens first.' 
            }, { status: 400 });
        }

        // Fetch real store info from panel API
        const storeData = await getStoreInfo({
            cookie: user.auth.cookie,
            name: user.auth.username
        });

        if (!storeData) {
            return NextResponse.json({ 
                error: 'Failed to fetch store info from panel' 
            }, { status: 500 });
        }

        // Return data in expected format
        const storeInfo = {
            "object": "user",
            "attributes": {
                "balance": storeData.store_balance,
                "cpu": storeData.store_cpu,
                "memory": storeData.store_memory,
                "disk": storeData.store_disk,
                "slots": storeData.store_slots,
                "ports": storeData.store_ports,
                "backups": storeData.store_backups,
                "databases": storeData.store_databases
            }
        };

        return NextResponse.json(storeInfo);
    } catch (error) {
        console.error('Error fetching store info:', error);
        return NextResponse.json({ 
            error: 'Failed to fetch store information' 
        }, { status: 500 });
    }
}
