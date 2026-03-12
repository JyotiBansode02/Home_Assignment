import React, { useState } from 'react';

const Movies = () => {
  const movieData = [
    { id: 1, title: "Inception", year: "2010", genre: "Sci-Fi", director: "Christopher Nolan"},
    { id: 2, title: "The Dark Knight", year: "2008", genre: "Action", director: "Christopher Nolan" },
    { id: 3, title: "Interstellar", year: "2014", genre: "Sci-Fi", director: "Christopher Nolan"},
    { id: 4, title: "The Godfather", year: "1972", genre: "Crime", director: "Francis Ford Coppola"},
    { id: 5, title: "Pulp Fiction", year: "1994", genre: "Crime", director: "Quentin Tarantino" }
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMovies, setFilteredMovies] = useState(movieData);

  // 2. Search Logic
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    const filtered = movieData.filter(movie => 
      movie.title.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredMovies(filtered);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🎬 Movie Search</h1>

      {/* Search Input */}
      <input 
        type="text" 
        placeholder="Search movie title..." 
        value={searchTerm}
        onChange={handleSearch}
        style={{ padding: '10px', width: '300px', marginBottom: '20px' }}
      />

      {/* 3. Movie List / Details View */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {filteredMovies.length > 0 ? (
          filteredMovies.map(movie => (
            <div key={movie.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '10px', width: '200px' }}>
              <h3>{movie.title}</h3>
              <p><strong>Year:</strong> {movie.year}</p>
              <p><strong>Genre:</strong> {movie.genre}</p>
              <p><strong>Director:</strong> {movie.director}</p>
            </div>
          ))
        ) : (
          <p>No movies found matching "{searchTerm}"</p>
        )}
      </div>
    </div>
  );
};

export default Movies;
