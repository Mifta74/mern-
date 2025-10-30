const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

router.post('/', async (req,res)=>{
  try {
    const s = await Student.create(req.body);
    res.status(201).json(s);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.get('/', async (req,res)=> {
  const students = await Student.find();
  res.json(students);
});

router.put('/:id', async (req,res)=> {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(updated);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.delete('/:id', async (req,res)=> {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
