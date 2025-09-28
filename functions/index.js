const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { onRequest } = require("firebase-functions/v2/https"); // ✅ import onRequest
dotenv.config();

// Initialize Stripe with your secret key
const stripe = require("stripe")(process.env.STRIPE_KEY);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.status(200).json({ message: "success!" });
});

// Payment route
app.post("/payment/create", async (req, res) => {
  const total = req.query.total;

  if (total > 0) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: total,
        currency: "usd",
      });

      res.status(201).json({
        clientSecret: paymentIntent.client_secret,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  } else {
    res.status(403).json({
      message: "total must be greater than 0",
    });
  }
});

// Export as Firebase Function
exports.api = onRequest(app);
