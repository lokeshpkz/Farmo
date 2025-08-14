interface StoreUser {
    cookie: string;
    name?: string;
}

interface JexactylUserData {
    store_balance: number;
    store_cpu: number;
    store_memory: number;
    store_disk: number;
    store_slots: number;
    store_ports: number;
    store_backups: number;
    store_databases: number;
}

const url = "https://panel.sillydev.co.uk/";

async function getBasicUserInfo(user: StoreUser): Promise<JexactylUserData | null> {
    const headers = {
        'authority': 'panel.sillydev.co.uk',
        'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate',
        'accept-language': 'en-US,en;q=0.8',
        'cookie': user.cookie,
        'priority': 'u=0, i',
        'sec-ch-ua': '"Not)A;Brand";v="8", "Chromium";v="138", "Brave";v="138"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'none',
        'sec-fetch-user': '?1',
        'sec-gpc': '1',
        'upgrade-insecure-requests': '1',
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36'
    };

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: headers
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const html = await response.text();
        const match = html.match(/window\.JexactylUser\s*=\s*(\{[\s\S]*?\});/);
        if (match && match[1]) {
            const userData = JSON.parse(match[1]);
            
            // Extract only the required fields from the response
            const extractedData: JexactylUserData = {
                store_balance: userData.store_balance || 0,
                store_cpu: userData.store_cpu || 0,
                store_memory: userData.store_memory || 0,
                store_disk: userData.store_disk || 0,
                store_slots: userData.store_slots || 0,
                store_ports: userData.store_ports || 0,
                store_backups: userData.store_backups || 0,
                store_databases: userData.store_databases || 0
            };
            
            return extractedData;
        } else {
            console.log("JexactylUser not found in HTML.");
            return null;
        }
    } catch (err: any) {
        console.error(
            `[${user.name || 'Unknown'}] ${new Date().toLocaleTimeString()} | Error: ${err.response?.status || "Unknown"} - ${err.response?.data || err.message}`
        );
        return null;
    }
}

export async function getStoreInfo(user: StoreUser): Promise<JexactylUserData | null> {
    return await getBasicUserInfo(user);
}
