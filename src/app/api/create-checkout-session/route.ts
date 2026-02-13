import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { stripeConfig, pricingPlans } from '@/lib/stripe-config'

// Initialize Stripe (server-side only)
const stripe = new Stripe(stripeConfig.secretKey, {
  apiVersion: '2023-10-16',
})

export async function POST(request: NextRequest) {
  try {
    const { plan, quotientType, successUrl, cancelUrl } = await request.json()

    if (!plan || !pricingPlans[plan as keyof typeof pricingPlans]) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      )
    }

    const selectedPlan = pricingPlans[plan as keyof typeof pricingPlans]

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: selectedPlan.name,
              description: `Access to ${quotientType === 'all' ? 'all quotients' : quotientType + ' quotient'} analysis`,
              images: ['https://quotient-app.com/images/og-image.jpg'],
            },
            unit_amount: Math.round(selectedPlan.price * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        plan,
        quotientType,
      },
      // Customize the checkout experience
      allow_promotion_codes: true,
      billing_address_collection: 'optional',
      customer_email: undefined, // Will be collected during checkout
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
