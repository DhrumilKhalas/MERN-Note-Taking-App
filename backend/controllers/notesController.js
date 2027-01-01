const Note = require("../models/notesModel");
const asyncHandler = require("express-async-handler");

// Returns true if the note belongs to the logged-in user
const isOwner = (note, user) => note.user.toString() === user._id.toString();

const notesController = {
  getAllNotes: asyncHandler(async (req, res) => {
    const notes = await Note.find({ user: req.user._id });
    res.json(notes);
  }),

  createNote: asyncHandler(async (req, res) => {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
      res.status(400);
      throw new Error("Please fill all the fields!");
    }

    const note = new Note({
      user: req.user._id,
      title,
      content,
      category,
    });
    const createdNote = await note.save();
    res.status(201).json(createdNote);
  }),

  getASingleNoteById: asyncHandler(async (req, res) => {
    const note = await Note.findById(req.params.id);

    if (!note) {
      res.status(404);
      throw new Error("Note not found!");
    }

    // Notes are private: only the owner can read them
    if (!isOwner(note, req.user)) {
      res.status(403);
      throw new Error("You can't access this note!");
    }

    res.json(note);
  }),

  updateNote: asyncHandler(async (req, res) => {
    const { title, content, category } = req.body;
    const note = await Note.findById(req.params.id);

    // Check that the note exists before checking who owns it
    if (!note) {
      res.status(404);
      throw new Error("Note not found!");
    }

    if (!isOwner(note, req.user)) {
      res.status(403);
      throw new Error("You can't perform this action!");
    }

    note.title = title;
    note.content = content;
    note.category = category;
    const updatedNote = await note.save();
    res.json(updatedNote);
  }),

  deleteaNote: asyncHandler(async (req, res) => {
    const note = await Note.findById(req.params.id);

    if (!note) {
      res.status(404);
      throw new Error("Note not found!");
    }

    if (!isOwner(note, req.user)) {
      res.status(403);
      throw new Error("You can't perform this action!");
    }

    await note.deleteOne();
    res.json({ message: "Note Removed!" });
  }),
};

module.exports = notesController;
