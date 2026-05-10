const pool = require('../config/db');

// GET /users/:id/posts
async function getUserPosts(req, res, next) {
    try {
        const { id } = req.params;

        const [users] = await pool.query(
            'SELECT * FROM users WHERE id = ?',
            [id]
        );

        if (users.length === 0) {
            return res.status(404).json({ erreur: 'Utilisateur introuvable' });
        }

        const [posts] = await pool.query(
            'SELECT * FROM posts WHERE user_id = ?',
            [id]
        );

        res.json({ utilisateur: users[0], posts });
    } catch (err) {
        next(err);
    }
}

// POST /users
async function createUser(req, res, next) {
    try {
        const { nom, email } = req.body;

        const [result] = await pool.query(
            'INSERT INTO users (nom, email) VALUES (?, ?)',
            [nom, email]
        );

        res.status(201).json({ id: result.insertId, nom, email });
    } catch (err) {
        next(err);
    }
}

// DELETE /users/:id
async function deleteUser(req, res, next) {
    try {
        const { id } = req.params;

        const [result] = await pool.query(
            'DELETE FROM users WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ erreur: 'Utilisateur introuvable' });
        }

        res.status(204).send();
    } catch (err) {
        next(err);
    }
}

module.exports = { getUserPosts, createUser, deleteUser };