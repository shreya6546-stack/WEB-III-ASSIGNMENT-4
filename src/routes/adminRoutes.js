import express from 'express';
import { getAllUsers, getAllNotes, getAuditLogs } from '../controllers/adminController.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken, authorizeRoles('admin'));

router.get('/users', getAllUsers);
router.get('/notes', getAllNotes);
router.get('/audit', getAuditLogs);

export default router;
