import { useRef } from "react";
import { Link } from "react-router-dom";
import arrowCarusel from "../assets/down-chevron.png";
import "../css/caruseltrend.css";

function Caruseltrend({ carusel }) {
  const caruselRef = useRef();

  const scroll = (direction) => {
    const card = caruselRef.current.querySelector(".card-trend");
    const gap = 30;
    const widthCard = card.offsetWidth + gap;

    if (!card) return;

    caruselRef.current.scrollBy({
      left: direction === "left" ? -widthCard : widthCard,
      behavior: "smooth",
    });
  };

  return (
    <div className="wrapper-carusel">
      <h3 className="text-trend">В тренде</h3>
      <div className="wrapper-slider">
        <button onClick={() => scroll("left")} className="btn-left">
          <img src={arrowCarusel} alt="arrow-left" className="arrow-carusel" />
        </button>
        <div ref={caruselRef} className="carusel">
          {carusel.slice(45, 57).map((movie, i) => (
            <Link
              to={`/movie/${encodeURIComponent(movie.name)}`}
              style={{ backgroundImage: `url(${movie.image.medium})` }}
              key={movie.id}
              className="card-trend"
            >
              <div className="wrapper-poster-carusel">
                <img src={movie.image.medium} alt="img" className="imgCard" />
              </div>
              <h4 className="title-carusel">{movie.name}</h4>
              <span className="cardCount">{i + 1}</span>
            </Link>
          ))}
        </div>
        <button onClick={() => scroll("right")} className="btn-right">
          <img
            src={arrowCarusel}
            alt="arrow-left"
            className="arrow-carusel-right"
          />
        </button>
      </div>
    </div>
  );
}

export default Caruseltrend;
