import { Router } from 'express';
import { getFullMenu } from '../repos/menuRepo';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const menu = await getFullMenu();
        res.json(menu);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch menu' });
    }
});

export default router;