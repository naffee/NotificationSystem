import * as Brevo from '@getbrevo/brevo';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the API functionality
const apiInstance = new Brevo.TransactionalSMSApi();

// Set the API Key
if (process.env.BREVO_API_KEY) {
    apiInstance.setApiKey(Brevo.TransactionalSMSApiApiKeys.apiKey, process.env.BREVO_API_KEY);
}

export const sendSMS = async (to: string, content: string, sender: string = 'NotifSys') => {
    if (!process.env.BREVO_API_KEY) {
        console.log(`[MOCK SMS] To: ${to}, Content: ${content}`);
        return { messageId: 'mock-sms-id' };
    }

    const sendTransacSms = new Brevo.SendTransacSms();
    sendTransacSms.sender = sender;
    sendTransacSms.recipient = to;
    sendTransacSms.content = content;

    try {
        const data = await apiInstance.sendTransacSms(sendTransacSms);
        console.log('SMS sent successfully. Data: ' + JSON.stringify(data));
        return data;
    } catch (error: any) {
        console.error('Error sending SMS:', error.body || error);
        throw error;
    }
};
