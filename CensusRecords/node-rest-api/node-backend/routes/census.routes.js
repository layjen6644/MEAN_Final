const express = require('express');
const router = express.Router();
const Census = require('../models/census');
console.log('Census routes file loaded');
router.get('/census', async (req, res) => {
    try {
        const censusRecords = await Census.find();
        res.json(censusRecords);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/census', async (req, res) => {
    try {
        const newCensus = new Census(req.body);
        await newCensus.save();
        res.status(201).json(newCensus);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put('/census/:id', async (req, res) => {
    try {
        const updatedCensus = await Census.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedCensus) {
            return res.status(404).json({ message: 'Census record not found' });
        }
        res.json(updatedCensus);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete('/census/:id', async (req, res) => {
    try {
        const deletedCensus = await Census.findByIdAndDelete(req.params.id);
        if (!deletedCensus) {
            return res.status(404).json({ message: 'Census record not found' });
        }
        res.json({ message: 'Census record deleted' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;