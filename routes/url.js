const express = require('express');
const {handleGenerateShortUrl, handleAnalysis} = require('../controllers/url');
const router = express.Router();

console.log(handleGenerateShortUrl);
console.log(handleAnalysis)

router.post('/', handleGenerateShortUrl);
router.get('/analytics/:shortId',handleAnalysis);
module.exports = router;