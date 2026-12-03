import { useState } from "react";
import { TextField } from "../TextField";
import { Movie } from "../../types/Movie";

const isValidUrl = (url: string) => {
  const pattern = new RegExp(
    String.raw`^((([A-Za-z]{3,9}:(?:\/\/)?)(?:[-;:&=+$,\w]+@)?` +
      String.raw`[A-Za-z0-9.-]+|(?:www\.|[-;:&=+$,\w]+@)[A-Za-z0-9.-]+)` +
      String.raw`((?:\/[+\~%/.\w\-_]*)?\??(?:[-+=&;%@,.\w_]*)#?` +
      String.raw`(?:[,.!/\\\w]*))?)$`,
  );
  return pattern.test(url);
};

type Props = {
  onAdd: (movie: Movie) => void;
};

export const NewMovie: React.FC<Props> = ({ onAdd }) => {
  // Increase the count after successful form submission
  // to reset touched status of all the `Field`s
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    imdbUrl: "",
    imdbId: "",
  });
  const isFormValid =
    formData.title.trim().length > 0 &&
    formData.imageUrl.trim().length > 0 &&
    formData.imdbUrl.trim().length > 0 &&
    formData.imdbId.trim().length > 0;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const newMovie = {
      title: formData.title,
      description: formData.description,
      imgUrl: formData.imageUrl,
      imdbUrl: formData.imdbUrl,
      imdbId: formData.imdbId,
    };

    onAdd(newMovie);
  };

  return (
    <form className="NewMovie" onSubmit={handleSubmit}>
      <h2 className="title">Add a movie</h2>

      <TextField
        name="title"
        label="Title"
        value={formData.title}
        onChange={(value) =>
          setFormData({
            ...formData,
            title: value,
          })
        }
        required
      />

      <TextField
        name="description"
        label="Description"
        value={formData.description}
        onChange={(value) =>
          setFormData({
            ...formData,
            description: value,
          })
        }
      />

      <TextField
        name="imgUrl"
        label="Image URL"
        value={formData.imageUrl}
        onChange={(value) =>
          setFormData({
            ...formData,
            imageUrl: value,
          })
        }
        required
        validate={isValidUrl}
      />

      <TextField
        name="imdbUrl"
        label="Imdb URL"
        value={formData.imdbUrl}
        onChange={(value) =>
          setFormData({
            ...formData,
            imdbUrl: value,
          })
        }
        required
        validate={isValidUrl}
      />

      <TextField
        name="imdbId"
        label="Imdb ID"
        value={formData.imdbId}
        onChange={(value) =>
          setFormData({
            ...formData,
            imdbId: value,
          })
        }
        required
      />

      <div className="field is-grouped">
        <div className="control">
          <button
            type="submit"
            data-cy="submit-button"
            className="button is-link"
            disabled={!isFormValid}
          >
            Add
          </button>
        </div>
      </div>
    </form>
  );
};
