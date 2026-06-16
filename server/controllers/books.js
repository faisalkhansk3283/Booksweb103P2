import { pool } from '../config/database.js';

const getBooks = async (req, res) => {
    try {
        const results = await pool.query('SELECT * FROM books');
        res.status(200).json(results.rows);
    } catch (error) {
        res.status(409).json({ error: error.message });
    }
};

const getBook = async (req, res) => {
    try {
        const { id } = req.params;
        const results = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
        if (results.rows.length === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.status(200).json(results.rows[0]);
    } catch (error) {
        res.status(409).json({ error: error.message });
    }
};

export default { getBooks, getBook };