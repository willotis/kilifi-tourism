const { client } = require('../config/redis');

const setCache = (duration) => {
    return async (req, res, next) => {
        if (req.method !== 'GET') {
            res.set('Cache-Control', 'no-store');
            return next();
        }

        const key = `cache:${req.originalUrl || req.url}`;

        try {
            const cachedData = await client.get(key);
            if (cachedData) {
                res.set('Cache-Control', `public, max-age=${duration}`);
                return res.json(JSON.parse(cachedData));
            }

            // Patch res.json to cache the data before sending it
            const originalJson = res.json;
            res.json = function (data) {
                client.setEx(key, duration, JSON.stringify(data));
                res.set('Cache-Control', `public, max-age=${duration}`);
                return originalJson.call(this, data);
            };

            next();
        } catch (err) {
            console.error('Cache error:', err);
            next();
        }
    };
};

module.exports = { setCache };
