const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');

router.get('/', enrollmentController.getAllEnrollments);
router.get('/student/:studentId', enrollmentController.getEnrollmentsByStudent);
router.get('/course/:courseId', enrollmentController.getEnrollmentsByCourse);
router.post('/', enrollmentController.createEnrollment);
router.post('/mark-completed', enrollmentController.markLessonCompleted);
router.put('/:id', enrollmentController.updateEnrollment);
router.delete('/:id', enrollmentController.deleteEnrollment);

module.exports = router;
