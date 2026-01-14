/**
 * Stripe Payment Intent API Route
 * Configured for Polish BLIK payments via Przelewy24
 * 
 * For "Działalność Nierejestrowana" - tracks all transactions for tax compliance
 */

import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: '2025-12-15.clover',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      amount, 
      customerEmail, 
      customerName, 
      productName,
      metadata = {} 
    } = body;

    // Validate required fields
    if (!amount || !customerEmail || !customerName || !productName) {
      return NextResponse.json(
        { error: 'Missing required fields: amount, customerEmail, customerName, productName' },
        { status: 400 }
      );
    }

    // Validate amount (must be positive and in grosze - smallest PLN unit)
    const amountInGrosze = Math.round(amount * 100);
    if (amountInGrosze < 100) { // Minimum 1 PLN
      return NextResponse.json(
        { error: 'Amount must be at least 1.00 PLN' },
        { status: 400 }
      );
    }

    // Create Payment Intent with P24 (Przelewy24/BLIK) enabled
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInGrosze,
      currency: 'pln',
      payment_method_types: ['p24', 'card'], // P24 enables BLIK, Card as fallback
      confirmation_method: 'automatic', // Required for BLIK code entry flow
      metadata: {
        customer_name: customerName,
        customer_email: customerEmail,
        product_name: productName,
        platform: 'sproutsly',
        tax_year: new Date().getFullYear().toString(),
        ...metadata,
      },
      receipt_email: customerEmail,
      description: `Sproutsly - ${productName}`,
      statement_descriptor_suffix: 'SPROUTSLY',
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      amount: amount,
      currency: 'PLN',
    });

  } catch (err: unknown) {
    console.error('[Stripe] Payment Intent creation error:', err);
    
    if (err instanceof Stripe.errors.StripeError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.statusCode || 500 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST.' },
    { status: 405 }
  );
}
