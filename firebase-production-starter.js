// Optional production Firebase starter.
// Replace these placeholders with your Firebase web app config.
// Do NOT put Firebase Admin/service-account credentials in frontend code.

export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Recommended collections:
// businesses/{businessId}
//   name, slug, logoUrl, status, createdAt
// businesses/{businessId}/cards/{platform}
//   platform, destinationUrl, cardToken, active
// analytics/{cardToken}/events/{eventId}
//   eventType, timestamp, userAgent, referrer
