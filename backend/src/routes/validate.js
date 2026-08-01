import express from 'express';
import { validateIdea, getValidationReport } from '../controllers/validateController.js';

const router = express.Router();

router.post('/idea', validateIdea);
router.get('/report/:id', getValidationReport);

export default router;
