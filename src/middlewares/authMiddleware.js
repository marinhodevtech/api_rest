const authMiddleware = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    const validApiKey = process.env.API_KEY || 'mysecretkey';

    if (apiKey && apiKey === validApiKey) {
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized: Invalid or missing API Key' });
    }
};

module.exports = authMiddleware;
