# Press For Luck

A minimal digital experience: activate 15 minutes of luck.

## Setup

1. Install dependencies:
   npm install

2. Run locally:
   npm run dev

3. Deploy on Vercel.

## Stripe setup

Create `.env.local` locally and add:

NEXT_PUBLIC_SITE_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_PRICE_ID=price_your_price_id_here

On Vercel, add the same variables in Project Settings > Environment Variables.
Use the live domain for NEXT_PUBLIC_SITE_URL when deployed.

The Activate button currently opens Stripe Checkout if the env variables are set.
After successful payment, the user returns to `/success`, where the 15-minute timer starts.
