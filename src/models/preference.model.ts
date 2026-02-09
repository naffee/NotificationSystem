import mongoose, { Schema, Document } from 'mongoose';

export interface IUSER_PREFERENCE extends Document {
    userId: string;
    channels: {
        email: boolean;
        inApp: boolean;
        push: boolean;
    };
    email: string;
    phoneNumber?: string;
}

const UserPreferenceSchema: Schema = new Schema({
    userId: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    phoneNumber: { type: String },
    channels: {
        email: { type: Boolean, default: true },
        inApp: { type: Boolean, default: true },
        sms: { type: Boolean, default: false },
        push: { type: Boolean, default: false },
    },
}, { timestamps: true });

export default mongoose.model<IUSER_PREFERENCE>('UserPreference', UserPreferenceSchema);
