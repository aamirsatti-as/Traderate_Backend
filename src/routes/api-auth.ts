import { Router } from 'express';
const { login, signup, googleLogin } = require('../controllers/authController');

const router = Router();
router.post('/login', login);
router.post('/signup', signup);
router.post('/google', googleLogin);

export default router;
