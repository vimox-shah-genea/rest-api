const request = require('supertest');
const { expect } = require('chai');
const app = require('../index');

describe('Notes API CRUD Tests', () => {
    
    // GET /notes - Initial notes
    it('should retrieve all notes', async () => {
        const res = await request(app).get('/notes');
        expect(res.status).to.equal(200);
        expect(res.body).to.be.an('array');
        expect(res.body.length).to.be.at.least(2); // Based on our in-memory data
    });

    // POST /notes - Create a new note
    it('should create a new note', async () => {
        const newNote = { title: 'Test Note', content: 'Testing content' };
        const res = await request(app)
            .post('/notes')
            .send(newNote);
        
        expect(res.status).to.equal(201);
        expect(res.body).to.have.property('id');
        expect(res.body.title).to.equal(newNote.title);
        expect(res.body.content).to.equal(newNote.content);
    });

    // GET /notes/:id - Retrieve specific note
    it('should retrieve a specific note by ID', async () => {
        const res = await request(app).get('/notes/1');
        expect(res.status).to.equal(200);
        expect(res.body.id).to.equal(1);
    });

    // PUT /notes/:id - Update a note
    it('should update an existing note', async () => {
        const updatedData = { title: 'Updated Title' };
        const res = await request(app)
            .put('/notes/1')
            .send(updatedData);
        
        expect(res.status).to.equal(200);
        expect(res.body.title).to.equal(updatedData.title);
    });

    // DELETE /notes/:id - Delete a note
    it('should delete a note', async () => {
        const res = await request(app).delete('/notes/2');
        expect(res.status).to.equal(200);
        expect(res.body.message).to.equal('Note deleted successfully');

        // Verify it's gone
        const checkRes = await request(app).get('/notes/2');
        expect(checkRes.status).to.equal(404);
    });

    // Error Handling
    it('should return 404 for non-existent note', async () => {
        const res = await request(app).get('/notes/999');
        expect(res.status).to.equal(404);
    });

    it('should return 400 when creating note without title', async () => {
        const res = await request(app)
            .post('/notes')
            .send({ content: 'No title' });
        expect(res.status).to.equal(400);
    });
});
