import "../css/catalogmovies.css";
import { useAuthContext } from "../context/AuthContext";

function Catalogmovies() {
  const { searchMovie } = useAuthContext();

  const categories = [
    { genre: "Драма", genredb: "Drama" },
    { genre: "Криминал", genredb: "Crime" },
    { genre: "Боевик", genredb: "Action" },
    { genre: "Научная фантастика", genredb: "Sci-Fi" },
    { genre: "Романтика", genredb: "Romance" },
    { genre: "Приключения", genredb: "Adventure" },
    { genre: "Анимация", genredb: "Animation" },
    { genre: "Фэнтези", genredb: "Fantasy" },
  ];

  return (
    <div className="wrapper-sidbar">
      <div className="wrapper-gsanre">
        <p className="text-genres">Жанры</p>
        <ul className="list-catalog">
          {categories.map((genres, i) => (
            <li key={i} className="name-genre">
              <button
                onClick={() => searchMovie(genres.genredb)}
                className="btn-genre"
              >
                {genres.genre}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Catalogmovies;
