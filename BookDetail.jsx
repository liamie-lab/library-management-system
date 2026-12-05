
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/books/${id}`
        );

        if (!response.ok) {
          throw new Error('Book not found');
        }

        setBook(await response.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) return <p>Loading book details...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>Genre: {book.genre}</p>
      <p>Description: {book.description || 'No description available.'}</p>
      <Link to="/">Back to Books</Link>
    </div>
  );
}

export default BookDetail;

