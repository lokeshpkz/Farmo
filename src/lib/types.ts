import { Types } from 'mongoose';

export interface TrackingData {
  startingCredits: number;
  successCount: number;
  failCount: number;
  todayEarned: number;
  remaining: number;
  lastReset: Date;
}

export interface AuthData {
  username: string;
  email: string;
  passwordHash: string;
  cookie: string;
  xsrfToken: string;
  farmingStarted: boolean;
}

export interface User {
  _id?: Types.ObjectId;
  id?: string;
  auth: AuthData;
  tracking: TrackingData;
  createdAt: Date;
}

export interface UserDocument extends Omit<User, '_id'> {
  _id: Types.ObjectId;
}
