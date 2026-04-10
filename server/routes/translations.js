const express = require('express');
const router = express.Router();
const translations = require('../translations');

router.get('/', (req, res) => {
  const lang = req.query.lang || 'en';
  const data = translations[lang] || translations['en'];
  res.json(data);
});

module.exports = router;
