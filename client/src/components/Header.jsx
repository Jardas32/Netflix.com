import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { useState, useEffect } from "react";
import logo from "../assets/NetflixLogo.svg";
import "../css/header.css";

function Header() {
  const [hiddenHeader, setHiddenHeader] = useState(false);
  const navigate = useNavigate();
  const { user, openLogout, setOpenLogout, logout } = useAuthContext();

  useEffect(() => {
    const autoScroll = () => {
      if (window.scrollY > 80) {
        setHiddenHeader(true);
      } else {
        setHiddenHeader(false);
      }
    };

    window.addEventListener("scroll", autoScroll);

    return () => {
      window.removeEventListener("scroll", autoScroll);
    };
  }, []);

  return (
    <div
      className={`${
        !hiddenHeader ? "wrapper-header" : "wrapper-header active"
      }`}
    >
      <img
        onClick={() => navigate("/")}
        src={logo}
        alt="logo"
        className="logo"
      />

      {user && (
        <div className="wrapper-search">
          <input type="text" placeholder="Введите название фильма..." />
          <button className="btn-search">Поиск</button>
        </div>
      )}

      {user ? (
        <div className="wrapper-user">
          <div
            onClick={() => setOpenLogout((prev) => !prev)}
            className="btn-open"
          >
            <h4 className="title-user">
              <span>Здравствуй:</span> {user.username}
            </h4>
          </div>
          <h4
            onClick={() => logout()}
            className={`logout ${openLogout ? "active" : ""}`}
          >
            Выход
          </h4>
        </div>
      ) : (
        <Link to="/login" className="btn-login">
          Войти
        </Link>
      )}
    </div>
  );
}

export default Header;
