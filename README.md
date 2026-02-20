# 🌴 Kilifi County Tourism Web Application

A modern, high-performance tourism portal designed for Kilifi County. Built with a focus on **security**, **scalability**, and **premium user experience**.

## 🚀 Features

- **Authentication:** Secure login/register with JWT Access & Refresh token strategy (HttpOnly Cookies).
- **Listings:** Explore pristine beaches, luxury hotels, and cultural tours.
- **Bookings:** Seamless booking system for tourism activities and accommodation.
- **Payments:** Integrated M-Pesa/PesaFlow STK Push with secure webhook verification.
- **Performance:** Implemented Redis caching and PM2 clustering for high traffic handling.
- **Security:** Hardened with Helmet, Rate Limiting, CORS lockdown, and protection against admin role injection.

## 🛠️ Tech Stack

- **Frontend:** React, TailwindCSS, Lucide Icons, Vite.
- **Backend:** Node.js, Express, Mongoose.
- **Database:** MongoDB (Data Storage), Redis (Caching).
- **Process Management:** PM2 (Cluster Mode).
- **Load Testing:** k6 by Grafana.

## 📦 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB
- Redis (Optional but recommended for performance)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/willotis/kilifi-tourism.git
   cd kilifi-tourism
   ```

2. Setup Backend:
   ```bash
   cd server
   npm install
   cp .env.example .env # Update your variables
   npm run dev
   ```

3. Setup Frontend:
   ```bash
   cd ../app
   npm install
   npm run dev
   ```

## 🛡️ Security & Performance

This project has been audited and hardened for production:
- **Rate Limiting:** Prevents brute-force attacks on API endpoints.
- **Redis Cache:** Reduces database load by 90% during traffic surges.
- **Spike Ready:** Optimized to handle up to 2,000 concurrent users using PM2 Cluster Mode.

## 🧪 Testing

Run the k6 performance tests located in `/server/tests`:
```bash
k6 run tests/spike-test.js
k6 run tests/payment-stress-test.js
```

## 📄 License
ISC
