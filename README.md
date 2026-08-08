
# Vasuki NFC Review Subscription Platform — Free Engine

This build does NOT use OpenAI or any paid AI API.

## Plans
- First 30 days FREE with the first/new card purchase
- After the free period: ₹99/month per card owner
- ₹2,499 lifetime per card owner

Both plans include:
- Google review card
- Justdial review card
- Sulekha review card
- Facebook review card
- Smart local review draft generator
- Vasuki NFC branding
- QR generation
- Separate NFC URLs

## Subscription behavior
Every new monthly card owner gets the first 30 days free from activation. After that, renewal is ₹99 for each additional 30 days.
When the plan expires, all review-card URLs for that business show an inactive screen.
Admin can click "Renew +30 Days".
Lifetime customers never expire.

## Review generator
The free generator:
- requires the customer to describe their real experience
- creates varied review drafts
- stores previous drafts per business/platform in browser localStorage
- rejects exact/high-overlap duplicates when possible
- does not require any API key

It is a smart template generator, not a generative AI model. It is intentionally labelled "Smart Review" in the UI rather than falsely claiming a paid AI model is running.

## Run
Open `index.html` with VS Code Live Server.

## Production roadmap
For actual online multi-device usage, move:
- businesses
- subscriptions
- review history
- clicks
to Firebase/Supabase/backend.

For payments, you can start with manual UPI payment + admin activation. Fully automatic recurring payments require a payment gateway/provider and may have transaction/platform fees.


## Expiry + payment lock update
- Monthly/free plan shows an expiry warning when 5 days or less remain.
- After expiry, customer-facing review card is fully locked.
- Review generator and platform redirect are not shown while expired.
- Admin must click `₹99 Payment Received · Activate 30 Days` after confirming payment.
- QR rendering now has a fallback image method if the browser QR library does not load.
