import { User } from './models/User';
import { connectToDatabase } from './mongodb';
import { User as UserType } from './types';
import bcrypt from 'bcrypt';

export const findUserByEmail = async (email: string): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        const user = await User.findOne({ 'auth.email': email }).lean();
        return user ? { ...user, id: user._id.toString() } : null;
    } catch (error) {
        console.error('Error finding user by email:', error);
        return null;
    }
};

export const findUserById = async (id: string): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        const user = await User.findById(id).lean();
        return user ? { ...user, id: user._id.toString() } : null;
    } catch (error) {
        console.error('Error finding user by ID:', error);
        return null;
    }
};

export const createUser = async (data: { username: string, email: string, password: string }): Promise<UserType> => {
    try {
        await connectToDatabase();
        
        const existingUser = await User.findOne({ 'auth.email': data.email });
        if (existingUser) {
            throw new Error('User with this email already exists.');
        }

        const passwordHash = await bcrypt.hash(data.password, 10);
        const newUser = new User({
            auth: {
                username: data.username,
                email: data.email,
                passwordHash,
                cookie: '',
                xsrfToken: '',
                farmingStarted: false,
            },
            tracking: {
                startingCredits: 0,
                successCount: 0,
                failCount: 0,
                todayEarned: 0,
                remaining: 0,
                lastReset: new Date(),
            },
            createdAt: new Date(),
        });

        const savedUser = await newUser.save();
        return { ...savedUser.toObject(), id: savedUser._id.toString() };
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};

export const updateUserFarmingStatus = async (userId: string, status: boolean): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        const user = await User.findByIdAndUpdate(
            userId,
            { 'auth.farmingStarted': status },
            { new: true }
        ).lean();
        
        return user ? { ...user, id: user._id.toString() } : null;
    } catch (error) {
        console.error('Error updating farming status:', error);
        return null;
    }
};

export const updateUserTokens = async (userId: string, tokens: { cookie: string, xsrfToken: string }): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        const user = await User.findByIdAndUpdate(
            userId,
            {
                'auth.cookie': tokens.cookie,
                'auth.xsrfToken': tokens.xsrfToken
            },
            { new: true }
        ).lean();
        
        return user ? { ...user, id: user._id.toString() } : null;
    } catch (error) {
        console.error('Error updating user tokens:', error);
        return null;
    }
};

export const getUserCredits = async (userId: string): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        
        // Simply get current user data without any modifications
        const user = await User.findById(userId).lean();
        if (!user) return null;

        // Return user data as-is from MongoDB
        // No automatic updates, no daily resets
        // Background service will handle all updates
        return { ...user, id: user._id.toString() };
    } catch (error) {
        console.error('Error retrieving user credits:', error);
        return null;
    }
};

export const updateUserCredits = async (userId: string, credits: number): Promise<UserType | null> => {
    try {
        await connectToDatabase();
        const user = await User.findByIdAndUpdate(
            userId,
            { 'tracking.startingCredits': credits },
            { new: true }
        ).lean();
        
        return user ? { ...user, id: user._id.toString() } : null;
    } catch (error) {
        console.error('Error updating user credits:', error);
        return null;
    }
};
