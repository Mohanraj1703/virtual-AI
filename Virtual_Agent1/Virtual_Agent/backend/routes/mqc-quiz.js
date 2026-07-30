// Simple Express endpoint to fetch quiz questions from Open Trivia Database
const express = require('express');
const axios = require('axios');
const router = express.Router();

// GET /api/mqc-quiz
router.get('/mqc-quiz', async (req, res) => {
  try {
    // You can customize amount, category, difficulty, type
    const response = await axios.get('https://opentdb.com/api.php?amount=5&type=multiple');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quiz questions.' });
  }
});

module.exports = router;
