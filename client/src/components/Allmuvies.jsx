import { Link } from "react-router-dom";

import stars from "../assets/star.png";

import Pagination from "./Pagination";
import Catalogmovies from "../components/Catalogmovies";

import "../css/allmuvies.css";

function Allmuvies({ movies, currentPage, setCurrentPage, loads }) {
  const itemsPrePage = 21;

  // Количество страниц
  const totalPages = Math.ceil(movies.length / itemsPrePage);

  // Последний элемент текущей страницы
  const lastItems = currentPage * itemsPrePage;

  // Первый элемент текущей страницы
  const firstItems = lastItems - itemsPrePage;

  // Фильмы текущей страницы
  const currentItems = movies.slice(firstItems, lastItems);

  // =========================
  // PREVIOUS PAGE
  // =========================

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // =========================
  // NEXT PAGE
  // =========================

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div className="wrapper-movies">
      <h3 className="tetx-muvies">Все фильмы</h3>

      <div className="wrapper-center-movies">
        {/* SIDEBAR */}

        <div className="wrapper-sidbar">
          <Catalogmovies />
        </div>

        {/* MOVIES */}

        <div className="wrapper-movies-right">
          <div className="wrapper-grids">
            {/* =========================
                LOADING SKELETON
            ========================= */}

            {loads
              ? Array(6)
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
                  ))
              : /* =========================
                 MOVIES
              ========================= */

                currentItems.map((movie) => (
                  <Link
                    key={movie.id}
                    to={`/movie/${encodeURIComponent(movie.name)}`}
                    className="card-muvie"
                  >
                    {/* IMAGE */}

                    <div className="wrapper-img">
                      <img
                        src={movie.image?.medium}
                        alt={movie.name}
                        className="img-muvie"
                      />

                      <h3 className="title-card">{movie.name}</h3>
                    </div>

                    {/* INFO */}

                    <div className="wrapper-muvie-info">
                      {/* DESCRIPTION */}

                      <h3 className="desc">
                        {movie.summary
                          ?.replace(/<[^>]*>/g, "")
                          .replace(/\s+/g, " ")
                          .trim()
                          .slice(0, 90)}
                        ...
                      </h3>

                      {/* GENRE */}

                      <p className="gener">{movie.genres?.[0]}</p>

                      {/* DATA */}

                      <div className="wrapper-data">
                        {/* STARS */}

                        <div className="wrapper-stars">
                          {[
                            ...Array(
                              Math.round(Number(movie.rating?.average || 0))
                            ),
                          ].map((_, i) => (
                            <img
                              key={i}
                              src={stars}
                              alt="star"
                              className="stars"
                            />
                          ))}
                        </div>

                        {/* DATE */}

                        <span className="data-text">{movie.premiered}</span>
                      </div>
                    </div>
                  </Link>
                ))}
          </div>

          {/* =========================
              PAGINATION
          ========================= */}

          {!loads && movies.length > 0 && (
            <Pagination
              prevPage={prevPage}
              nextPage={nextPage}
              totalPages={totalPages}
              currentPage={currentPage}
              itemsPrePage={itemsPrePage}
              movies={movies}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Allmuvies;
