import { Link } from "react-router-dom";
import stars from "../assets/star.png";
import Pagination from "./Pagination";
import Catalogmovies from "../components/Catalogmovies";
import "../css/allmuvies.css";

function Allmuvies({ movies, currentPage, setCurrentPage, loads }) {
  const itemsPrePage = 21;
  const totalPages = Math.ceil(movies.length / itemsPrePage);
  const lastItems = currentPage * itemsPrePage;
  const firstItems = Math.ceil(lastItems - itemsPrePage);
  const currentItems = movies.slice(firstItems, lastItems);

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div className="wrapper-movies">
      <h3 className="tetx-muvies">Все фильмы</h3>
      <div className="wrapper-center-movies">
        <div className="wrapper-sidbar">
          <Catalogmovies />
        </div>
        <div className="wrapper-movies-right">
          <div className="wrapper-grids">
            {movies.length === 0 &&
              Array(6)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="card-muvie">
                    <div className="wrapper-img">
                      <div className="skeleton skeleton-img"></div>
                    </div>
                    <div className="wrapper-muvie-info">
                      <div className="skeleton skeleton-title"></div>
                      <div className="skeleton skeleton-text"></div>
                      <div className="wrapper-data">
                        <div className="skeleton skeleton-stars"></div>
                        <div className="skeleton skeleton-date"></div>
                      </div>
                    </div>
                  </div>
                ))}
            {loads
              ? currentItems.map((_, i) => (
                  <div key={i} className="card-muvie">
                    <div className="wrapper-img">
                      <div className="skeleton skeleton-img"></div>
                    </div>
                    <div className="wrapper-muvie-info">
                      <div className="skeleton skeleton-title"></div>
                      <div className="skeleton skeleton-text"></div>
                      <div className="wrapper-data">
                        <div className="skeleton skeleton-stars"></div>
                        <div className="skeleton skeleton-date"></div>
                      </div>
                    </div>
                  </div>
                ))
              : currentItems.map((movie) => (
                  <Link
                    key={movie.id}
                    to={`/movie/${movie.id}`}
                    className="card-muvie"
                  >
                    <div className="wrapper-img">
                      <img src={movie.poster} alt="img" className="img-muvie" />
                      <h3 className="title-card">{movie.title}</h3>
                    </div>
                    <div className="wrapper-muvie-info">
                      <h3 className="desc">{movie.description}</h3>
                      <p className="gener">{movie.genre}</p>
                      <div className="wrapper-data">
                        <div className="wrapper-stars">
                          {[...Array(Math.round(Number(movie.rating)))].map(
                            (_, i) => (
                              <img
                                key={i}
                                src={stars}
                                alt="star"
                                className="stars"
                              />
                            )
                          )}
                        </div>
                        <span className="data-text">
                          {new Date(movie.relase_data).getFullYear()}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
          </div>
          <Pagination
            prevPage={prevPage}
            nextPage={nextPage}
            totalPages={totalPages}
            currentPage={currentPage}
            itemsPrePage={itemsPrePage}
            movies={movies}
          />
        </div>
      </div>
    </div>
  );
}

export default Allmuvies;
