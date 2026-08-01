import { v4 as uuidv4 } from 'uuid';
import { analyzeIdea } from '../services/aiService.js';

const validations = new Map();

export const validateIdea = async (req, res) => {
  try {
    const { idea, industry, targetMarket } = req.body;

    if (!idea) {
      return res.status(400).json({ error: 'Idea is required' });
    }

    const validationId = uuidv4();
    const timestamp = new Date();

    const analysis = await analyzeIdea({
      idea,
      industry,
      targetMarket
    });

    const validationData = {
      id: validationId,
      idea,
      industry,
      targetMarket,
      analysis,
      timestamp,
      status: 'completed'
    };

    validations.set(validationId, validationData);

    res.status(200).json({
      success: true,
      validationId,
      data: validationData
    });
  } catch (error) {
    console.error('Validation error:', error);
    res.status(500).json({ error: error.message || 'Validation failed' });
  }
};

export const getValidationReport = async (req, res) => {
  try {
    const { id } = req.params;

    const validation = validations.get(id);
    if (!validation) {
      return res.status(404).json({ error: 'Validation report not found' });
    }

    res.status(200).json({
      success: true,
      data: validation
    });
  } catch (error) {
    console.error('Report retrieval error:', error);
    res.status(500).json({ error: error.message || 'Report retrieval failed' });
  }
};
