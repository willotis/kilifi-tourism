const axios = require('axios');
const crypto = require('crypto');
const Booking = require('../models/Booking');

// @desc    Initiate PesaFlow/M-Pesa STK Push
// @route   POST /api/payments/stkpush
// @access  Private
const initiateSTKPush = async (req, res) => {
    const { bookingId, phoneNumber } = req.body;

    try {
        const booking = await Booking.findById(bookingId).populate('listingId');
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        const amount = booking.totalPrice;

        // Format phone number to 254...
        let formattedPhone = phoneNumber.replace('+', '');
        if (formattedPhone.startsWith('0')) {
            formattedPhone = '254' + formattedPhone.substring(1);
        }

        // PesaFlow specific headers & payload (General structure)
        // Note: In real scenarios, you follow their specific auth (often API Key + Client ID)
        const payload = {
            account_id: bookingId,
            amount_expected: amount,
            phone_number: formattedPhone,
            desc: `Payment for ${booking.listingType} booking: ${bookingId}`,
            callback_url: process.env.CALLBACK_URL,
            client_id: process.env.PESAFLOW_CLIENT_ID
        };

        // In a real PesaFlow integration, you might need to generate a signature
        // This is a placeholder for the API call
        /*
        const response = await axios.post(process.env.PESAFLOW_STK_PUSH_URL, payload, {
          headers: {
            'x-api-key': process.env.PESAFLOW_API_KEY,
            'Content-Type': 'application/json'
          }
        });
        */

        // For demo purposes, we'll simulate a successful initiation
        console.log('Initiating PesaFlow STK Push:', payload);

        res.status(200).json({
            message: 'STK Push initiated. Please check your phone.',
            merchantRequestId: `req_${Date.now()}`
        });

    } catch (error) {
        console.error('Payment Error:', error);
        res.status(500).json({ message: 'Payment initiation failed', error: error.message });
    }
};

// @desc    PesaFlow Callback handler
// @route   POST /api/payments/callback
// @access  Public (Webhook)
const paymentCallback = async (req, res) => {
    try {
        const { payment_reference, client_invoice_ref, status } = req.body;
        const signature = req.headers['x-pesaflow-signature'];

        // Audit Fix: Verify that the request actually came from PesaFlow
        if (!signature || signature !== process.env.PESAFLOW_SECRET) {
            console.error('Unauthorized callback attempt detected');
            return res.status(401).send('Unauthorized');
        }

        const booking = await Booking.findById(client_invoice_ref);
        if (booking) {
            if (status === 'SUCCESS' || status === 'COMPLETED') {
                booking.status = 'confirmed';
                // You might want to add payment details to the model
                // booking.paymentDetails = { reference: payment_reference, method: 'MPESA' };
            } else {
                // Handle failed payment
            }
            await booking.save();
        }

        res.status(200).send('OK');
    } catch (error) {
        console.error('Callback Error:', error);
        res.status(500).send('Error');
    }
};

module.exports = { initiateSTKPush, paymentCallback };
