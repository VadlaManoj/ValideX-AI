import express from 'express';
import { createProfile, getProfile, updateProfile } from '../controllers/profileController.js';

const router = express.Router();

router.post('/', createProfile);
router.get('/:userId', getProfile);
router.put('/:userId', updateProfile);

export default router;
