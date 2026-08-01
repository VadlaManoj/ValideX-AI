import { v4 as uuidv4 } from 'uuid';
import { generateProfessionalSummary } from '../services/aiService.js';

const profiles = new Map();

export const createProfile = async (req, res) => {
  try {
    const {
      name,
      email,
      github,
      linkedin,
      leetcode,
      kaggle,
      hackerrank,
      portfolio
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const userId = uuidv4();
    const timestamp = new Date();

    const professionalSummary = await generateProfessionalSummary({
      name,
      github,
      linkedin
    });

    const profileData = {
      id: userId,
      name,
      email,
      github,
      linkedin,
      leetcode,
      kaggle,
      hackerrank,
      portfolio,
      professionalSummary,
      createdAt: timestamp,
      updatedAt: timestamp,
      careerReadinessScore: 7.5,
      skillGaps: ['Machine Learning', 'Cloud Architecture']
    };

    profiles.set(userId, profileData);

    res.status(201).json({
      success: true,
      userId,
      profile: profileData
    });
  } catch (error) {
    console.error('Profile creation error:', error);
    res.status(500).json({ error: error.message || 'Profile creation failed' });
  }
};

export const getProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const profile = profiles.get(userId);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.status(200).json({
      success: true,
      profile
    });
  } catch (error) {
    console.error('Profile retrieval error:', error);
    res.status(500).json({ error: error.message || 'Profile retrieval failed' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const updates = req.body;

    const profile = profiles.get(userId);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const updatedProfile = {
      ...profile,
      ...updates,
      updatedAt: new Date()
    };

    profiles.set(userId, updatedProfile);

    res.status(200).json({
      success: true,
      profile: updatedProfile
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: error.message || 'Profile update failed' });
  }
};
