import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { stripeConfig } from '@/lib/stripe-config'

const stripe = new Stripe(stripeConfig.secretKey, {
  apiVersion: '2023-10-16',
})

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    )
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      stripeConfig.webhookSecret
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    )
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const plan = session.metadata?.plan
      const quotientType = session.metadata?.quotientType
      const customerEmail = session.customer_details?.email

      console.log('Payment successful!')
      console.log('Plan:', plan)
      console.log('Quotient:', quotientType)
      console.log('Customer:', customerEmail)

      // Here you would typically:
      // 1. Update database to mark user as paid
      // 2. Send confirmation email
      // 3. Grant access to the purchased content
      
      // For now, we'll just log it
      // In production, save to your database
      break
    }

    case 'payment_intent.succeeded': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent
      console.log('PaymentIntent succeeded:', paymentIntent.id)
      break
    }

    case 'payment_intent.payment_failed': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent
      console.log('Payment failed:', paymentIntent.id)
      break
    }

    default:
      console.log(`Unhandled event type: ${event.type}`)
  }

  return NextResponse.json({ received: true })
}
