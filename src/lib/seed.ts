import { connectToDatabase } from './mongodb';
import { User } from './models/User';
import bcrypt from 'bcrypt';

export async function seedDatabase() {
    try {
        await connectToDatabase();
        
        // Check if test user already exists
        const existingUser = await User.findOne({ 'auth.email': 'demo@example.com' });
        if (existingUser) {
            console.log('Test user already exists, skipping seed');
            return;
        }

        // Create test user
        const passwordHash = await bcrypt.hash('password123', 10);
        const testUser = new User({
            auth: {
                username: 'demo_user',
                email: 'demo@example.com',
                passwordHash,
                cookie: 'default_cookie_value_askfjghaskfgasfkgjhasf',
                xsrfToken: 'default_xsrf_token_value_askdfjghaskdfjhg',
                farmingStarted: false,
            },
            tracking: {
                startingCredits: 1000,
                successCount: 120,
                failCount: 5,
                todayEarned: 240,
                remaining: 760,
                lastReset: new Date(),
            },
            createdAt: new Date(),
        });

        await testUser.save();
        console.log('Test user created successfully');
        
    } catch (error) {
        console.error('Error seeding database:', error);
    }
}

// Run seed if this file is executed directly
if (require.main === module) {
    seedDatabase().then(() => {
        console.log('Seeding completed');
        process.exit(0);
    }).catch((error) => {
        console.error('Seeding failed:', error);
        process.exit(1);
    });
}
