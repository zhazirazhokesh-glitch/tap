import { Router } from 'express';
import TeacherController from '../controllers/teacherController';

const router = Router();
const teacherController = new TeacherController();

router.get('/teachers', teacherController.getTeachers.bind(teacherController));
router.get('/teachers/:id', teacherController.getTeacherById.bind(teacherController));
router.post('/teachers', teacherController.createTeacher.bind(teacherController));
router.put('/teachers/:id', teacherController.updateTeacher.bind(teacherController));

export default router;