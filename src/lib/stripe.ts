import { loadStripe } from '@stripe/stripe-js'

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

// Lazily loaded Stripe instance
export const stripePromise = loadStripe(stripePublishableKey || '')

// Stripe Price IDs - replace with actual price IDs from your Stripe dashboard
export const STRIPE_PRICES = {
  pro: import.meta.env.VITE_STRIPE_PRO_PRICE_ID || 'price_YOUR_PRO_PLAN_PRICE_ID',
}


/**
 * Redirects the user to a Stripe Checkout session
 * This calls the Supabase Edge Function which creates the session
 */
export async function redirectToCheckout(userId: string, email: string) {
  // Call Supabase edge function to create a checkout session
  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-checkout-session`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify({
      userId,
      email,
      priceId: STRIPE_PRICES.pro,
      successUrl: `${window.location.origin}/billing?success=true`,
      cancelUrl: `${window.location.origin}/billing?canceled=true`,
    }),
  })

  const { url, error } = await response.json()

  if (error) throw new Error(error)
  if (url) window.location.href = url
}
