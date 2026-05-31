import Stripe from "stripe";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    const priceId = process.env.STRIPE_PRICE_ID;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    if (!stripeSecretKey || !priceId) {
      return NextResponse.json(
        { error: "Stripe environment variables are missing." },
        { status: 500 }
      );
    }

    const stripe = new Stripe(stripeSecretKey);

    // Stripe Checkout keeps payment secure and lets Apple Pay / Google Pay
    // appear automatically when available for the customer.
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
      payment_method_types: ["card"],
      allow_promotion_codes: false,
      billing_address_collection: "auto",
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 500 }
    );
  }
}
