import 'server-only';

// Where site messages land. Server-only so the addresses never ship to the browser.
// Override with CONTACT_TO_MAIN / CONTACT_TO_MEDIA in Vercel if they ever change.
export const INBOX_MAIN = process.env.CONTACT_TO_MAIN || 'kdbuimail@gmail.com';
export const INBOX_MEDIA = process.env.CONTACT_TO_MEDIA || 'kdb.media.prod@gmail.com';
