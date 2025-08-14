import { connectToDatabase } from './mongodb';
import { User } from './models/User';
import { User as UserType } from './types';

/**
 * Update farming progress from background service
 * This function should be called by your background script/service
 */
export const updateFarmingProgress = async (
    userId: string, 
    successCount: number, 
    failCount: number, 
    earnedCredits: number
): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        
        const user = await User.findById(userId);
        if (!user) return null;

        // Update tracking data from background service
        user.tracking.successCount = successCount;
        user.tracking.failCount = failCount;
        user.tracking.todayEarned = earnedCredits;
        user.tracking.remaining = user.tracking.startingCredits - earnedCredits;

        const updatedUser = await user.save();
        return { ...updatedUser.toObject(), id: updatedUser._id.toString() };
    } catch (error) {
        console.error('Error updating farming progress:', error);
        return null;
    }
};

/**
 * Update user's cookie and XSRF token from background service
 */
export const updateUserSessionData = async (
    userId: string, 
    cookie: string, 
    xsrfToken: string
): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        
        const user = await User.findByIdAndUpdate(
            userId,
            {
                'auth.cookie': cookie,
                'auth.xsrfToken': xsrfToken
            },
            { new: true }
        ).lean();
        
        return user ? { ...user, id: user._id.toString() } : null;
    } catch (error) {
        console.error('Error updating session data:', error);
        return null;
    }
};

/**
 * Get current farming status and tracking data
 */
export const getFarmingStatus = async (userId: string): Promise<{
    farmingStarted: boolean;
    tracking: any;
} | null> => {
    try {
        await connectToDatabase();
        
        const user = await User.findById(userId).select('auth.farmingStarted tracking').lean();
        if (!user) return null;

        return {
            farmingStarted: user.auth.farmingStarted,
            tracking: user.tracking
        };
    } catch (error) {
        console.error('Error getting farming status:', error);
        return null;
    }
};

/**
 * Reset daily tracking data (called at midnight or when needed)
 */
export const resetDailyTracking = async (userId: string): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        
        const user = await User.findById(userId);
        if (!user) return null;

        // Reset daily tracking
        user.tracking.todayEarned = 0;
        user.tracking.lastReset = new Date();

        const updatedUser = await user.save();
        return { ...updatedUser.toObject(), id: updatedUser._id.toString() };
    } catch (error) {
        console.error('Error resetting daily tracking:', error);
        return null;
    }
};
