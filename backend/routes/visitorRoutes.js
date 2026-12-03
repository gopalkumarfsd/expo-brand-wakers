const express = require('express');
const router = express.Router();
const Visitor = require('../models/Visitor');

// 1.  current stats fetch 

router.get('/stats', async (req, res) => {
  try {
    let stats = await Visitor.findOne();
    if (!stats) {
      stats = await Visitor.create({ count: 1250, lastUpdated: new Date() });
    }
    res.json({
      count: stats.count.toLocaleString(),
      lastUpdated: new Date(stats.lastUpdated).toLocaleDateString('en-GB')
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 2.  tab count increase

let lastHitTime = 0;
router.post('/increment', async (req, res) => {
  try {
    const currentTime = Date.now();
    let stats = await Visitor.findOne();
    
    if (!stats) {
      stats = await Visitor.create({ count: 1250, lastUpdated: new Date() });
    } else {
      if (currentTime - lastHitTime > 2000) {
        stats.count += 1;
        stats.lastUpdated = new Date();
        await stats.save();
        lastHitTime = currentTime;
      }
    }

    res.json({
      count: stats.count.toLocaleString(),
      lastUpdated: new Date(stats.lastUpdated).toLocaleDateString('en-GB')
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;