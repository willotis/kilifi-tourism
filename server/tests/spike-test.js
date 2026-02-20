import http from 'k6/http';
import { check, sleep } from 'k6';

/**
 * BRAVO DELUXE: Spike Test Script
 * Scenario: A massive traffic surge (e.g., Black Friday or Viral Social Media Post)
 * Goal: Test if the server crashes or handles the surge gracefully.
 */

export const options = {
    stages: [
        { duration: '10s', target: 50 },    // Low traffic (Baseline)
        { duration: '30s', target: 2000 },  // ⚠️ THE SPIKE: Jump from 50 to 2000 users in 30 seconds
        { duration: '1m', target: 2000 },   // Sustain high pressure
        { duration: '30s', target: 50 },    // Quick cool down
        { duration: '10s', target: 0 },
    ],
    thresholds: {
        // We expect some lag, but let's set a realistic high-pressure boundary
        'http_req_duration': ['p(99)<2000'], // 99% of requests must stay under 2s during the crash peak
        'http_req_failed': ['rate<0.10'],    // Max 10% failure during a massive spike
    },
};

const BASE_URL = 'http://localhost:5000/api';

export default function () {
    // Simulate users hitting the landing page / listings (most common during spike)
    let responses = http.batch([
        ['GET', `${BASE_URL}/hotels`],
        ['GET', `${BASE_URL}/tours`],
    ]);

    check(responses[0], { 'hotels loaded': (r) => r.status === 200 });
    check(responses[1], { 'tours loaded': (r) => r.status === 200 });

    sleep(1); // Users usually stay on page looking at results
}
