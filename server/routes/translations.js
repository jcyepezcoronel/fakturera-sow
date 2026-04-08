const express = require('express');
const router = express.Router();
const translations = require('../translations');

// just return translations from file, no need for db
router.get('/', (req, res) => {
  const lang = req.query.lang || 'en';
  const data = translations[lang] || translations['en'];
  res.json(data);
});

module.exports = router;
