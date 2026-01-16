import express from 'express';
import userRoutes from '../modules/users/users.routes.js';
import authRoutes from '../modules/auth/auth.routes.js';
import skillsRoutes from '../modules/skills/skills.routes.js';
import handshakesRoutes from '../modules/handshakes/handshakes.routes.js';

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
router.use('/auth', authRoutes);
router.use('/skills', skillsRoutes);
router.use('/users', userRoutes);
router.use('/handshakes', handshakesRoutes);

export default router;

