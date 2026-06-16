const API_URL = 'http://localhost:3000/api/books';

const fetchBooks = async () => {
    try {
        const response = await fetch(API_URL);
        const books = await response.json();
        displayBooks(books);
    } catch (error) {
        console.error('Error fetching books:', error);
        document.getElementById('books-grid').innerHTML = '<p>Error loading books.</p>';
    }
};

const displayBooks = (books) => {
    const grid = document.getElementById('books-grid');
    grid.innerHTML = books.map(book => `
        <a href="book.html?id=${book.id}" class="book-card">
            <img src="${book.image}" alt="${book.title}" />
            <div class="book-card-body">
                <h2>${book.title}</h2>
                <p class="author">by ${book.author}</p>
                <span class="tag">${book.genre}</span>
                <p class="rating">⭐ ${book.rating}</p>
            </div>
        </a>
    `).join('');
};

fetchBooks();