import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProductById } from '../controllers/ProduitController.js';

const router = express.Router();

// Add logging middleware
router.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    console.log('Request Body:', req.body);
    next();
});

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', async (req, res) => {
    try {
        console.log('Attempting to create product...');
        await createProduct(req, res);
    } catch (error) {
        console.error('Error in route handler:', error);
        res.status(500).json({ error: error.message });
    }
});
router.delete('/:id', deleteProduct);

export default router;