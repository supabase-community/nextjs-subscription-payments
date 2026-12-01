import Stripe from 'stripe';

const stripeKey =
  process.env.STRIPE_SECRET_KEY_LIVE ?? process.env.STRIPE_SECRET_KEY ?? '';

export const stripe = stripeKey
  ? new Stripe(stripeKey, {
      // No `apiVersion` here: the SDK uses the API version it was built for, so the
      // response shapes always match its types. Upgrade the SDK to move API versions.
      // https://docs.stripe.com/sdks/set-version?lang=node
      // Register this as an official Stripe plugin.
      // https://stripe.com/docs/building-plugins#setappinfo
      appInfo: {
        name: 'Next.js Subscription Starter',
        version: '0.0.0',
        url: 'https://github.com/supabase-community/nextjs-subscription-payments'
      }
    })
  : null;
