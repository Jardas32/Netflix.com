import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import Comments from "../components/Comments";
import "../css/moviepage.css";

function Moviepage() {
  const [movie, setMovie] = useState(null);
  const { id } = useParams();
  const { openComments, setOpenComments, navigate } = useAuthContext();

  const getCurrentMovie = async () => {
    try {
      const resMovies = await fetch(`http://localhost:5000/api/movie/${id}`);

      const data = await resMovies.json();

      if (!resMovies.ok) {
        console.log(data.msg);
      }
      setMovie(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getCurrentMovie();
  }, [id]);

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
          style={{ backgroundImage: `url(${movie.poster})` }}
        >
          <div className="overlay"></div>
          <div className="movie-info">
            <h1 className="movie-title">{movie.title.toUpperCase()}</h1>
            <p className="movie-details">
              <span>Год: {new Date(movie.relase_data).getFullYear()}</span>
              <span>Жанр: {movie.genre}</span>
            </p>
            <p className="movie-description">{movie.description}</p>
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
            src={movie.triler.replace("watch?v=", "embed/")}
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
