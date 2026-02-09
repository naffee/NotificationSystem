import { Request, Response } from 'express';
import UserPreference from '../models/preference.model';

export const getPreferences = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        let preference = await UserPreference.findOne({ userId });

        if (!preference) {
            return res.status(404).json({ error: 'Preferences not found' });
        }

        res.json(preference);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

export const updatePreferences = async (req: Request, res: Response) => {
    try {
        const { userId, email, phoneNumber, channels } = req.body;

        const preference = await UserPreference.findOneAndUpdate(
            { userId },
            { userId, email, phoneNumber, channels },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );

        res.json(preference);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};
