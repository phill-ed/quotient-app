// Stripe Configuration
// Get these from https://dashboard.stripe.com/apikeys

export const stripeConfig = {
  publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_your_key_here',
  secretKey: process.env.STRIPE_SECRET_KEY || 'sk_test_your_key_here',
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || 'whsec_your_webhook_secret',
}

// Pricing Configuration
export const pricingPlans = {
  single: {
    name: 'Single Quotient',
    price: 9.99, // USD
    priceId: 'price_single_quotient', // Stripe Price ID
    features: [
      'Access to 1 quotient assessment',
      'Detailed results analysis',
      'PDF download',
      'Email report'
    ]
  },
  all: {
    name: 'All Quotients Bundle',
    price: 29.99, // USD
    priceId: 'price_all_quotients', // Stripe Price ID
    features: [
      'Access to ALL 5 quotients',
      'Complete results analysis',
      'PDF download for each',
      'Email reports',
      'Compare all quotients',
      'Priority support'
    ],
    popular: true
  }
}

// Payment status storage (in production, use a database)
export const paymentStatus: Record<string, { paid: boolean; plan: string; timestamp: number }> = {}
