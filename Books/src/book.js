const API_URL = 'http://localhost:3000/api/books';

const fetchBook = async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        document.getElementById('book-detail').innerHTML = '<p>Book not found.</p>';
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`);
        const book = await response.json();
        displayBook(book);
    } catch (error) {
        console.error('Error fetching book:', error);
    }
};

const displayBook = (book) => {
    document.title = `${book.title} — BookShelf`;
    document.getElementById('book-detail').innerHTML = `
        <div class="detail-container">
            <img src="${book.image}" alt="${book.title}" />
            <div class="detail-body">
                <h1>${book.title}</h1>
                <div class="detail-meta">
                    <span class="tag">${book.genre}</span>
                    <span class="tag">📅 ${book.year}</span>
                    <span class="rating">⭐ ${book.rating}</span>
                </div>
                <p><strong>Author:</strong> ${book.author}</p>
                <p class="desc">${book.description}</p>
            </div>
        </div>
    `;
};

fetchBook();