import mongoose from 'mongoose';

// Tracking data schema
const trackingSchema = new mongoose.Schema({
    startingCredits: { type: Number, default: 0 },
    successCount: { type: Number, default: 0 },
    failCount: { type: Number, default: 0 },
    todayEarned: { type: Number, default: 0 },
    remaining: { type: Number, default: 0 },
    lastReset: { type: Date, default: Date.now }
}, { _id: false });

// Auth details schema
const authSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true },
    passwordHash: { type: String, required: true },
    cookie: { type: String, default: null },
    xsrfToken: { type: String, default: null },
    farmingStarted: { type: Boolean, default: false }
}, { _id: false });

// Final user schema
const userSchema = new mongoose.Schema({
    auth: authSchema,
    tracking: trackingSchema,
    createdAt: { type: Date, default: Date.now }
});

// Create indexes for better performance
userSchema.index({ 'auth.email': 1 });
userSchema.index({ createdAt: -1 });

export const User = mongoose.models.User || mongoose.model('User', userSchema);
