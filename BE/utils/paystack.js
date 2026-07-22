import axios from "axios";

const BASE_URL = "https://api.paystack.co";

const paystack = axios.create({
    baseURL: BASE_URL,
    headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
    },
});

// Generate a unique payment reference

const generateReference = () => {
  return `VOTE-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
};

/**
 * Convert Naira to Kobo
 */
const toKobo = (amount) => {
  return amount * 100;
};

/**
 * Convert Kobo to Naira
 */
const toNaira = (amount) => {
  return amount / 100;
};

export { paystack, generateReference, toKobo, toNaira };