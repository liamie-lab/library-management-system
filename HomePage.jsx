
import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

function HomePage() {
  const [genre, setGenre] = useState('');
  const [search, setSearch] = useState('');

  return (
    <div className="container">
      <h1>Library Management System</h1>
      <p>Discover and explore our book collection.</p>

      <SearchBar onSearch={setSearch} />

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      >
        <option value="">All Genres</option>
        <option value="1">Fiction</option>
        <option value="2">Science</option>
        <option value="3">Technology</option>
        <option value="4">History</option>
      </select>

      <BookGrid genre={genre} search={search} />
    </div>
  );
}

export default HomePage;
