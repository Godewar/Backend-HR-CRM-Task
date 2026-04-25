const Request = require('../models/requestModel');

const createRequest = async (req, res) => {
  try {
    const { title, description, type } = req.body;
    const requested_by = req.user.id; // From JWT

    const request = await Request.create({ title, description, requested_by, type });
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create request' });
  }
};

const getRequests = async (req, res) => {
  try {
    const { status, type } = req.query;
    const requests = await Request.getAll({ status, type });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const request = await Request.findById(id);
    if (!request) return res.status(404).json({ error: 'Request not found' });
    if (request.status !== 'PENDING') return res.status(400).json({ error: 'Status already finalized' });

    const updated = await Request.updateStatus(id, status.toUpperCase());
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Update failed' });
  }
};

module.exports = { createRequest, getRequests, updateStatus };
