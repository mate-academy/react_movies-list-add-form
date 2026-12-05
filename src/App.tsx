import { useState } from 'react';
import './App.scss';
import { MoviesList } from './components/MoviesList';
import { NewMovie } from './components/NewMovie';
import moviesFromServer from './api/movies.json';
import { Movie } from './types/Movie';

export const App = () => {
  const [movies, setMovies] = useState<Movie[]>(moviesFromServer);
  // Changing the key remounts NewMovie to reset its values and errors
  const [formKey, setFormKey] = useState(0);

  const addMovie = (movie: Movie) => {
    setMovies(currentMovies => [...currentMovies, movie]);
    setFormKey(currentKey => currentKey + 1);
  };

  return (
    <div className="page">
      <div className="page-content">
        <MoviesList movies={movies} />
      </div>
      <div className="sidebar">
        <NewMovie key={formKey} onAdd={addMovie} />
      </div>
    </div>
  );
};
