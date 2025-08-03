
const pool = require('../db');

//obtener todas las tareas
const getAllTasks = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al obtener las tareas' });
    }
};

// Crear una nueva tarea
const createTask = async (req, res) => {
    try {
        const { title } = req.body;
        const result = await pool.query( '  INSERT INTO tasks (title) VALUES ($1) RETURNING *', [title] 
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al crear la tarea' });
    }
};

// Actualizar una tarea (completarla o editar)
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, completed } = req.body;

        const result = await pool.query( 'UPDATE tasks SET title = $1, completed = $2 WHERE id = $3 RETURNING *', [title, completed, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        } 
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json ({ error: 'Error al actualizar la tarea'});
    }
};

// Eliminar una tarea
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);

        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        }

        res.sendStatus(204);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al eliminar la tarea' });
    }
};

module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
};