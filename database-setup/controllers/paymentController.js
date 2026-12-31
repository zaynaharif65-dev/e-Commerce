const Stripe = require("stripe");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const createCheckoutSession = async (req, res) => {
  try {
    const { cart } = req.body;

    const lineItems = cart.map((product) => ({
      price_data: {
        currency: "usd",

        product_data: {
          name: product.title
        },

        unit_amount: Math.round(product.price * 100)
      },

      quantity: product.quantity
    }));

    const session = await stripe.checkout.sessions.create({

      line_items: lineItems,

      mode: "payment",

      success_url: "http://localhost:5173/payment-successful",

      cancel_url: "http://localhost:5173/checkout"
    });

    res.json({
      url: session.url
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Payment session could not be created"
    });
  }
};

module.exports = {
  createCheckoutSession
};