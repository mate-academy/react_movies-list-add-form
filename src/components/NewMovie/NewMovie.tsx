import { useState } from 'react';
import { TextField } from '../TextField';
import { Movie } from '../../types/Movie';

type Props = { onAdd: (movie: Movie) => void }

export const NewMovie: React.FC<Props> = ({onAdd}) => {
  // Increase the count after successful form submission
  // to reset touched status of all the `Field`s
  const [count, setCount] = useState(0);
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [imgUrl, setImgUrl] = useState('')
  const [imdbUrl, setImdbUrl] = useState('')
  const [imdbId, setImdbId] = useState('')

  let isDisabled = 
  title.trim() && 
  imgUrl.trim() &&
  imdbUrl.trim() && 
  imdbId.trim() ? false : true;


  return (
    <form 
    className="NewMovie" 
    key={count}
    onSubmit={(event) => {
      event.preventDefault();

      const movie = {
        title: title.trim(),
        description: description.trim(),
        imgUrl: imgUrl.trim(),
        imdbUrl: imdbUrl.trim(),
        imdbId: imdbId.trim(),
      }

      if(!movie.title || !movie.imgUrl || !movie.imdbUrl || !movie.imdbId) {
        return;
      }

      onAdd(movie);

      setCount(prev => prev + 1);
      setTitle('');
      setDescription('');
      setImgUrl('');
      setImdbUrl('');
      setImdbId('');
      }}
    >
      <h2 className="title">Add a movie</h2>

      <TextField
        name="title"
        label="Title"
        value={title}
        onChange={(str) => {setTitle(str)}}
        required
      />

      <TextField 
        name="description" 
        label="Description" 
        value={description}
        onChange={(str) => setDescription(str)}
      />

      <TextField 
        name="imgUrl" 
        label="Image URL" 
        value={imgUrl}
        onChange={(str) => setImgUrl(str)}
        required
      />

      <TextField 
        name="imdbUrl" 
        label="Imdb URL" 
        value={imdbUrl}
        onChange={(str) => setImdbUrl(str)}
        required
      />

      <TextField 
        name="imdbId" 
        label="Imdb ID" 
        value={imdbId}
        onChange={(str) => setImdbId(str)}
        required
      />

      <div className="field is-grouped">
        <div className="control">
          <button
            type="submit"
            data-cy="submit-button"
            className="button is-link"
            disabled={isDisabled}
          >
            Add
          </button>
        </div>
      </div>
    </form>
  );
};
