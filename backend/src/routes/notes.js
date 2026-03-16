const express = require('express');
const router = express.Router();
const Note = require('../models/note.model');
const fetchUser = require('../middleware/fetchUser');

// GET /api/notes/fetchallnotes - Fetch all notes for the logged-in user
router.get('/',async(req,res)=>{
  try {
    const notes = await Note.find({ user: req.user._id }).sort({ date: -1 });
    res.json(notes);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/fetchallnotes', fetchUser, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id }).sort({ date: -1 });
    res.json(notes);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/notes/addnote
router.post('/addnote', fetchUser, async (req, res) => {
  try {
    const { title, description, tag } = req.body;
    const note = new Note({
      user: req.user._id,
      title: title || '',
      description: description || '',
      tag: tag || 'general',
    });
    const savedNote = await note.save();
    res.json(savedNote);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/notes/updatenote/:id
router.put('/updatenote/:id', fetchUser, async (req, res) => {
  try {
    const { title, description, tag } = req.body;
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not allowed' });
    }
    if (title !== undefined) note.title = title;
    if (description !== undefined) note.description = description;
    if (tag !== undefined) note.tag = tag;
    await note.save();
    res.json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/notes/deletenote/:id
router.delete('/deletenote/:id', fetchUser, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not allowed' });
    }
    await Note.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
