const router = require('express').Router();
const Order = require('../models/order.model');

// CREATE
router.post('/', async (req, res) => {
  res.json(await Order.create(req.body));
});

// GET BY ID
router.get('/:id', async (req, res) => {
  res.json(await Order.findById(req.params.id));
});

// UPDATE
router.put('/:id', async (req, res) => {
  res.json(await Order.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

// DELETE
router.delete('/:id', async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
