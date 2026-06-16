import './config/dotenv.js';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import booksRouter from './routes/books.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// ── CORS ──
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// ── API ROUTES ──
app.use('/api/books', booksRouter);

// ── 404 CATCH-ALL ──
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});