import cors from 'cors';
import express from 'express';
import router from './routes/ProductRoute.js';

const app = express();
app.use(cors());
app.use(express.json());

// Add security headers
app.use((req, res, next) => {
    res.setHeader('Content-Security-Policy', "default-src 'self'; connect-src 'self'");
    next();
});

// Mount routes with /api prefix
app.use('/api/products', router);  // Changed from /api to /api/products

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));