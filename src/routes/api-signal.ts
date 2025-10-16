import { Router } from 'express';
const { createSignal, getAllSignals } = require('../controllers/signalController');
import { verifyToken } from '../middleware/authorization';
const router = Router();

router.use(verifyToken);
router.post('/', createSignal);
router.get('/', getAllSignals);

export default router;
