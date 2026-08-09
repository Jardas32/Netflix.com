import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import Comments from "../components/Comments";
import "../css/moviepage.css";

function Moviepage() {
  const [movie, setMovie] = useState(null);
  const { title } = useParams();
  const { openComments, setOpenComments, navigate, setMovies, movies } =
    useAuthContext();

  useEffect(() => {
    if (!movies || movies.length === 0) return;
    const currentMovie = movies.find((movie) => movie.name === title);
    setMovie(currentMovie || null);
  }, [title, movies]);

  console.log(movie);

  if (!movie) {
    return <p className="loading">Загрузка...</p>;
  }

  const goback = () => {
    navigate("/");
    setOpenComments(false);
  };

  return (
    <div className="wrapper-page">
      <div className="wrapper-movie">
        <button onClick={() => goback()} className="btn-home">
          Назад
        </button>
        <div
          className="movie-banner"
          style={{ backgroundImage: `url(${movie.image.original})` }}
        >
          <div className="overlay"></div>
          <div className="movie-info">
            <h1 className="movie-title">{movie.name.toUpperCase()}</h1>
            <p className="movie-details">
              <span>Год: {movie.ended}</span>
              <span>Жанр: {movie.genres[0]}</span>
            </p>
            <p className="movie-description">
              {movie.summary
                .replace(/<[^>]*>/g, "")
                .replace(/\s+/g, " ")
                .trim()}
            </p>
          </div>
        </div>
      </div>
      <div className="trailer-modal">
        <h4 className="btn-trailer">Смотреть трейлер</h4>
        <div className="trailer-content">
          <iframe
            className="video"
            width="100%"
            height="100%"
            src="..."
            title="Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
      <Comments />
    </div>
  );
}

export default Moviepage;
