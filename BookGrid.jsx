

import { useEffect, useState } from 'react';
import BookCard from './BookCard';

function BookGrid({ genre, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();

        if (genre) params.append('genreId', genre);
        if (search) params.append('search', search);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/books?${params}`
        );

        if (!response.ok) {
          throw new Error('Unable to fetch books');
        }

        const data = await response.json();
        setBooks(Array.isArray(data) ? data : data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [genre, search]);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>{error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
