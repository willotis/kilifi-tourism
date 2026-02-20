import http from 'k6/http';
import { check, sleep, group } from 'k6';

/**
 * M-Pesa Payment Flow Stress Test
 * 1. Login to get JWT
 * 2. Create a booking (simulates user selection)
 * 3. Initiate payment (STK Push)
 */

export const options = {
    stages: [
        { duration: '30s', target: 20 },  // Warm up: 20 users
        { duration: '1m', target: 100 },  // Stress: 100 users attempting payments
        { duration: '1m', target: 200 },  // High Stress: 200 users
        { duration: '30s', target: 0 },   // Cool down
    ],
    thresholds: {
        'http_req_failed': ['rate<0.05'], // Max 5% failure (payments are sensitive)
        'http_req_duration': ['p(95)<500'], // 95% of payment actions under 500ms
    },
};

const BASE_URL = 'http://localhost:5000/api';

export default function () {
    // --- STEP 1: LOGIN ---
    // Note: Using a pre-seeded user or common test account is better for massive load
    const loginPayload = JSON.stringify({
        email: 'testuser@example.com',
        password: 'password123',
    });

    const params = {
        headers: { 'Content-Type': 'application/json' },
    };

    const loginRes = http.post(`${BASE_URL}/users/login`, loginPayload, params);

    const token = loginRes.json('token');
    const authParams = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    };

    check(loginRes, { 'login success': (r) => r.status === 200 });

    if (!token) return; // Stop if login failed

    // --- STEP 2: CREATE BOOKING ---
    group('Payment Flow', function () {
        const bookingPayload = JSON.stringify({
            listingType: 'Hotel',
            listingId: '65c1234567890abcdef12345', // Use a valid MongoDB ID from your seed
            checkIn: '2024-12-01',
            checkOut: '2024-12-05',
            guests: 2,
            totalPrice: 15000,
        });

        const bookingRes = http.post(`${BASE_URL}/bookings`, bookingPayload, authParams);
        const bookingId = bookingRes.json('_id');

        check(bookingRes, { 'booking created': (r) => r.status === 201 });

        if (!bookingId) return;

        // --- STEP 3: INITIATE PAYMENT (STK PUSH) ---
        const paymentPayload = JSON.stringify({
            bookingId: bookingId,
            phoneNumber: '254700000000',
        });

        const paymentRes = http.post(`${BASE_URL}/payments/stkpush`, paymentPayload, authParams);

        check(paymentRes, {
            'stk push initiated': (r) => r.status === 200,
            'has merchantRequestId': (r) => r.json('merchantRequestId') !== undefined,
        });
    });

    sleep(Math.random() * 3 + 2); // Random sleep 2-5s to simulate "human" speed
}
