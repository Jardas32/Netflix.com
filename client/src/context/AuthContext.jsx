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

  const getMovies = async () => {
    setLoads(true);

    try {
      const res = await fetch("http://localhost:5000/api/movies");

      //  carusel
      const respons = await fetch("http://localhost:5000/api/carusel/movies");

      if (!res.ok) {
        const dataError = await res.json();
        console.log(dataError);
      }

      const data = await res.json();
      setTimeout(() => {
        setMovies(data);
        setLoads(false);
      }, 1500);

      //  carusel
      const dataCarusel = await respons.json();
      setCarusel(dataCarusel);
    } catch (err) {
      console.log(err);
    }
  };

  // getCarusel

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

  // register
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
      setStatus("Пароль должин быть минимум 6 символов!");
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

  // login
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
      setStatus("Пароль должин быть минимум 6 символов!");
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

  // middleware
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

  // logout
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

  // searchMovie
  const searchMovie = async (genre) => {
    if (!genre) {
      getMovies();
    }

    setLoads(true);

    try {
      const res = await fetch(
        `http://localhost:5000/search?q=${encodeURIComponent(genre)}`
      );

      const data = await res.json();
      setTimeout(() => {
        setMovies(data);
        setLoads(false);
      }, 1500);

      setCurrentPage(1);

      localStorage.setItem("currentPage", 1);
    } catch (err) {
      console.log(err);
    }
  };

  // footerInfo
  const getFooterInfo = async () => {
    try {
      const res = await fetch("http://localhost:5000/footerinfo");

      const dataFooter = await res.json();
      setFooterInfo(dataFooter);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getMovies();
    fetchCurrentUser();
    getFooterInfo();
  }, []);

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
