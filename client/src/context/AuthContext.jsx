import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [user, setUser] = useState(null);
  const [openLogout, setOpenLogout] = useState(false);

  const [forms, setForms] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [currentPage, setCurrentPage] = useState(() => {
    const getPage = localStorage.getItem("currnetPage");
    return getPage ? Number(getPage) : 1;
  });

  const [status, setStatus] = useState(null);

  // Все фильмы
  const [allMovies, setAllMovies] = useState([]);

  // Фильмы, которые сейчас показываем
  const [movies, setMovies] = useState([]);

  const [carusel, setCarusel] = useState([]);

  const [loads, setLoads] = useState(true);

  const [footerInfo, setFooterInfo] = useState([]);

  const [comments, setComments] = useState([]);

  const [openComments, setOpenComments] = useState(false);

  const [formComments, setFormComments] = useState({
    message: "",
    username: "",
    movie_id: "",
  });

  useEffect(() => {
    localStorage.setItem("currnetPage", currentPage);
  }, [currentPage]);

  const BASE_URL = "https://api.tvmaze.com/shows";

  // =========================
  // GET MOVIES
  // =========================

  const getMovies = async () => {
    setLoads(true);

    try {
      const res = await fetch(BASE_URL);

      if (!res.ok) {
        throw new Error(`HTTP error: ${res.status}`);
      }

      const data = await res.json();

      // Убираем фильмы без жанров
      const dataFilter = data.filter((movie) => movie.genres?.length > 0);

      // Сохраняем полный список
      setAllMovies(dataFilter);

      // Показываем полный список
      setMovies(dataFilter);

      // Данные для карусели
      setCarusel(data);

      // После загрузки возвращаемся на первую страницу
      setCurrentPage(1);
    } catch (err) {
      console.error("Ошибка загрузки фильмов:", err);
    } finally {
      // В любом случае убираем skeleton
      setLoads(false);
    }
  };

  // =========================
  // AUTO ROUTES
  // =========================

  const autoRouts = () => {
    setTimeout(() => {
      setStatus(null);

      navigate("/");

      setForms({
        name: "",
        email: "",
        password: "",
      });
    }, 2500);
  };

  // =========================
  // REGISTER
  // =========================

  const register = async (e) => {
    e.preventDefault();

    if (!forms.name || !forms.password || !forms.email) {
      setStatus("Заполните все поля!");

      setTimeout(() => {
        setStatus(null);
      }, 2500);

      return;
    }

    if (forms.password.length < 6) {
      setStatus("Пароль должен быть минимум 6 символов!");

      setTimeout(() => {
        setStatus(null);
      }, 2500);

      return;
    }

    try {
      const res = await fetch("http://localhost:5000/registration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(forms),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus(data.msg);
      } else {
        setStatus(data.msg);

        autoRouts();

        setOpenLogout(false);
      }

      setUser(data.user);

      fetchCurrentUser();
    } catch (err) {
      console.log(err);
    } finally {
      setTimeout(() => {
        setStatus(null);
      }, 2500);
    }
  };

  // =========================
  // LOGIN
  // =========================

  const login = async (e) => {
    e.preventDefault();

    if (!forms.email || !forms.password) {
      setStatus("Заполните все поля!");

      setTimeout(() => {
        setStatus(null);
      }, 2500);

      return;
    }

    if (forms.password.length < 6) {
      setStatus("Пароль должен быть минимум 6 символов!");

      setTimeout(() => {
        setStatus(null);
      }, 3000);

      return;
    }

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(forms),
      });

      const dataUser = await res.json();

      if (res.ok) {
        setStatus(dataUser.msg);

        fetchCurrentUser();

        setUser(dataUser);

        setOpenLogout(false);

        autoRouts();
      } else {
        setStatus(dataUser.msg);

        setTimeout(() => {
          setStatus(null);
        }, 2500);
      }
    } catch (err) {
      console.log(err);

      setTimeout(() => {
        setStatus(null);
      }, 2500);
    }
  };

  // =========================
  // CURRENT USER
  // =========================

  const fetchCurrentUser = async () => {
    try {
      const res = await fetch("http://localhost:5000/me", {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        setUser(null);
        return;
      }

      const data = await res.json();

      setUser(data.user);
    } catch (err) {
      console.error(err);

      setUser(null);
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = async () => {
    try {
      const res = await fetch("http://localhost:5000/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        setUser(null);

        console.log(data.msg);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // SEARCH BY GENRE
  // =========================

  const searchMovie = (genre) => {
    if (!genre) {
      setMovies(allMovies);
      setCurrentPage(1);
      return;
    }

    const findMovies = allMovies.filter((movie) => movie.genres[0] === genre);
    
    setMovies(findMovies);
    setCurrentPage(1);
  };

  // =========================
  // FOOTER INFO
  // =========================

  const getFooterInfo = async () => {
    try {
      const res = await fetch("http://localhost:5000/footerinfo");

      const dataFooter = await res.json();

      setFooterInfo(dataFooter);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // INITIAL LOAD
  // =========================

  useEffect(() => {
    getMovies();

    // fetchCurrentUser();
    // getFooterInfo();
  }, []);

  // =========================
  // CONTEXT
  // =========================

  const value = {
    forms,
    setForms,

    user,
    setUser,

    status,

    register,
    login,
    logout,

    openLogout,
    setOpenLogout,

    query,
    setQuery,

    searchMovie,

    movies,
    setMovies,

    allMovies,

    carusel,

    currentPage,
    setCurrentPage,

    loads,

    footerInfo,

    comments,
    setComments,

    formComments,
    setFormComments,

    openComments,
    setOpenComments,

    navigate,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuthContext = () => {
  return useContext(AuthContext);
};

export default AuthProvider;
