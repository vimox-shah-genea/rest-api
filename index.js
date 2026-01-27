const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store
let notes = [
    { id: 1, title: 'Welcome Note', content: 'This is your first note!', createdAt: new Date() },
    { id: 2, title: 'CRUD API', content: 'This project implements a basic CRUD API using Express.', createdAt: new Date() }
];
let nextId = 3;

// Routes

// GET /notes - Retrieve all notes
app.get('/notes', (req, res) => {
    res.json(notes);
});

// GET /notes/:id - Retrieve a specific note
app.get('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const note = notes.find(n => n.id === id);
    if (note) {
        res.json(note);
    } else {
        res.status(404).json({ message: 'Note not found' });
    }
});

// POST /notes - Create a new note
app.post('/notes', (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ message: 'Title and content are required' });
    }
    const newNote = {
        id: nextId++,
        title,
        content,
        createdAt: new Date()
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// PUT /notes/:id - Update an existing note
app.put('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, content } = req.body;
    const noteIndex = notes.findIndex(n => n.id === id);

    if (noteIndex !== -1) {
        notes[noteIndex] = {
            ...notes[noteIndex],
            title: title || notes[noteIndex].title,
            content: content || notes[noteIndex].content,
            updatedAt: new Date()
        };
        res.json(notes[noteIndex]);
    } else {
        res.status(404).json({ message: 'Note not found' });
    }
});

// DELETE /notes/:id - Delete a note
app.delete('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = notes.length;
    notes = notes.filter(n => n.id !== id);

    if (notes.length < initialLength) {
        res.json({ message: 'Note deleted successfully' });
    } else {
        res.status(404).json({ message: 'Note not found' });
    }
});

// Export for testing
module.exports = app;

// Start the server if not imported
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}
