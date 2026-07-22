import axios from "axios";

const BASE_URL = "https://api.paystack.co";
const PAYMENT_URL = `${BASE_URL}/payment/initialize`;
const VERIFY_URL = `${BASE_URL}/payment/verify/`;

const headers = {
    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
    "Content-Type": "application/json",
};// process.env.PAYSTACK_SECRET_KEY

const initializePayment = async (paymentData) => {
    try {
        const response = await axios.post(
            PAYMENT_URL, 
            paymentData, 
            { headers }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
};

const verifyPayment = async (reference) => {
    try {
        const response = await axios.get(
            `${VERIFY_URL}${reference}`,
            { headers }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
};

export { initializePayment, verifyPayment };