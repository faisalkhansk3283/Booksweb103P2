import './dotenv.js';
import { pool } from './database.js';
import books from '../data.js';

const createTableQuery = `
    DROP TABLE IF EXISTS books;

    CREATE TABLE IF NOT EXISTS books (
        id VARCHAR(255) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author VARCHAR(255) NOT NULL,
        genre VARCHAR(255) NOT NULL,
        year INT NOT NULL,
        rating DECIMAL(3, 1) NOT NULL,
        description TEXT NOT NULL,
        image VARCHAR(255) NOT NULL
    )
`;

const createBooksTable = async () => {
    try {
        await pool.query(createTableQuery);
        console.log('🎉 books table created successfully');
    } catch (err) {
        console.error('⚠️ error creating books table', err);
    }
};

const seedBooksTable = async () => {
    await createBooksTable();

    books.forEach((book) => {
        const insertQuery = {
            text: 'INSERT INTO books (id, title, author, genre, year, rating, description, image) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)'
        };

        const values = [
            book.id,
            book.title,
            book.author,
            book.genre,
            book.year,
            book.rating,
            book.description,
            book.image
        ];

        pool.query(insertQuery, values, (err, res) => {
            if (err) {
                console.error('⚠️ error inserting book', err);
                return;
            }
            console.log(`✅ ${book.title} added successfully`);
        });
    });
};

seedBooksTable();