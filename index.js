import express from "express";
import Stripe from "stripe";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16",
});

// API DUY NHẤT cần cho RN

app.get("/", async (req, res) => {
    res.send("<h1>day la node</h1>");
});
app.post("/payment-sheet", async (req, res) => {
    try {
        const paymentIntent = await stripe.paymentIntents.create({
            amount: 50000, // 500 VND (đơn vị nhỏ nhất)
            currency: "vnd",
            automatic_payment_methods: {
                enabled: true,
            },
        });

        res.json({
            paymentIntent: paymentIntent.client_secret,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});
app.post("/apple-pay", async (req, res) => {
    const paymentIntent = await stripe.paymentIntents.create({
        amount: 50000,
        currency: "vnd",
        payment_method_types: ["card"], // Apple Pay vẫn dùng card
    });

    res.json({
        clientSecret: paymentIntent.client_secret,
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Stripe backend running atm http://localhost:${process.env.PORT} \n https://extracellularly-unconditioned-fumiko.ngrok-free.dev/`);
});
