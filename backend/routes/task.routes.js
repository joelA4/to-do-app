const express = require('express');
const router = express.Router();
const {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
} = require('../controller/task.controller');

// GET todas las tareas
router.get('/', getAllTasks);

// POST nueva tarea
router.post('/', createTask);

// PUT actualizar tarea
router.put('/:id', updateTask);

// DELETE una tarea
router.delete('/:id', deleteTask);

module.exports = router;