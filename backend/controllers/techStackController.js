exports.getById = async (req, res) => {
    try {
        const row = await techStackService.getById(req.params.id);
        if (!row) return res.status(404).json({ message: 'Not found' });
        res.json(row);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
const techStackService = require('../services/techStackService');

exports.getAll = async (req, res) => {
    try {
        const rows = await techStackService.getAll();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const row = await techStackService.create(req.body);
        res.status(201).json(row);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        await techStackService.update(req.params.id, req.body);
        res.json({ message: 'Updated' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.delete = async (req, res) => {
    try {
        await techStackService.delete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
