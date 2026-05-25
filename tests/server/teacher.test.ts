import request from 'supertest';
import app from '../../src/server/app';
import { Teacher } from '../../src/server/models/teacher';

describe('Teacher API', () => {
    beforeAll(async () => {
        // Setup code to run before all tests, e.g., connecting to the database
    });

    afterAll(async () => {
        // Cleanup code to run after all tests, e.g., closing the database connection
    });

    it('should fetch all teachers', async () => {
        const response = await request(app).get('/api/teachers');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should fetch a teacher by ID', async () => {
        const teacher = await Teacher.create({ name: 'John Doe', subject: 'Math' });
        const response = await request(app).get(`/api/teachers/${teacher.id}`);
        expect(response.status).toBe(200);
        expect(response.body.name).toBe('John Doe');
    });

    it('should create a new teacher', async () => {
        const newTeacher = { name: 'Jane Smith', subject: 'Science' };
        const response = await request(app).post('/api/teachers').send(newTeacher);
        expect(response.status).toBe(201);
        expect(response.body.name).toBe(newTeacher.name);
    });

    it('should update an existing teacher', async () => {
        const teacher = await Teacher.create({ name: 'Mark Twain', subject: 'English' });
        const updatedTeacher = { name: 'Mark Twain', subject: 'Literature' };
        const response = await request(app).put(`/api/teachers/${teacher.id}`).send(updatedTeacher);
        expect(response.status).toBe(200);
        expect(response.body.subject).toBe(updatedTeacher.subject);
    });

    it('should delete a teacher', async () => {
        const teacher = await Teacher.create({ name: 'Emily Dickinson', subject: 'Poetry' });
        const response = await request(app).delete(`/api/teachers/${teacher.id}`);
        expect(response.status).toBe(204);
    });
});