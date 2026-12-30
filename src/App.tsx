import './App.scss';
import { MoviesList } from './components/MoviesList';
import { NewMovie } from './components/NewMovie';
import moviesFromServer from './api/movies.json';
import { useState } from 'react';
import { Movie } from './types/Movie';

const moviesToUse: Movie[] = moviesFromServer.map((movie: Movie) => ({
  ...movie,
}));

export const App = () => {
  const [movies, setMovies] = useState(moviesToUse);

  const onSubmit = (movie: Movie) => {
    const newMovies = [...movies, movie];

    setMovies(newMovies);
  };

  return (
    <div className="page">
      <div className="page-content">
        <MoviesList movies={movies} />
      </div>
      <div className="sidebar">
        <NewMovie onAdd={onSubmit} />
      </div>
    </div>
  );
};
