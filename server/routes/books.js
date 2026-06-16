import express from 'express';
import BooksController from '../controllers/books.js';

const router = express.Router();

router.get('/', BooksController.getBooks);
router.get('/:id', BooksController.getBook);

export default router;