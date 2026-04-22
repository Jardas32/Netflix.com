const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const { db } = require("./db.js");

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// getAllMovies
app.get("/api/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Ошибка при получении данных!" });
    }
    res.json(result);
  });
});

// getCarusel
app.get("/api/carusel/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Ошибка при получении данных!" });
    }
    res.json(result);
  });
});

// getCuurentMovie
app.get("/api/movie/:id", (req, res) => {
  db.query(
    "SELECT * FROM movies WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ msg: "Фильм с id ненайден!" });
      }

      res.json(result[0]);
    }
  );
});

// Register user
app.post("/registration", (req, res) => {
  const { name, password, email } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ msg: "Заполните все поля!" });
  }

  bcrypt.hash(password, 10, (err, hashpass) => {
    if (err) {
      return res.status(500).json({ msg: "Ошибка при хешировании пароля!" });
    }

    db.query("SELECT * FROM users WHERE email = ?", [email], (err, rows) => {
      if (err) {
        return res.status(500).json({ msg: "Ошибка при проверке email!" });
      }

      if (rows.length > 0) {
        return res.status(409).json({ msg: "Email уже используется!" });
      }

      db.query(
        "INSERT INTO users (username, password, email) VALUES (?, ?, ?)",
        [name, hashpass, email],
        (err, result) => {
          if (err) {
            return res.status(500).json({ msg: "Ошибка при регистрации!" });
          }

          const token = jwt.sign(
            {
              id: result.insertId,
              username: name,
              email: email,
            },
            process.env.SECRET_KEY,
            { expiresIn: "7d" }
          );

          res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 24 * 7,
          });

          res.json({
            msg: "Регистрация успешная!",
            username: name,
            email: email,
          });
        }
      );
    });
  });
});

// login
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(500).json({ msg: "Заполните все поля!" });
  }

  try {
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, result) => {
        if (err) {
          return res.status(401).json({ msg: "Ошибка при входе!" });
        }

        const user = result[0];

        if (result.length === 0) {
          return res.status(409).json({ msg: "Акаунт не найден!" });
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
          return res.status(409).json({ msg: "Неверный пароль!" });
        }

        const token = jwt.sign(
          {
            id: user.id,
            username: user.username,
            email: user.email,
          },
          process.env.SECRET_KEY,
          {
            expiresIn: "7d",
          }
        );

        res.cookie("token", token, {
          httpOnly: true,
          secure: false,
          sameSite: "lax",
          maxAge: 1000 * 60 * 60 * 24 * 7,
        });

        delete user.password;

        res.json({ msg: "Добро пожаловать!", user });
      }
    );
  } catch (err) {
    console.log(err);
  }
});

// middleware
function auth(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ msg: "Не авторизован" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Неверный токен" });
  }
}

//me
app.get("/me", auth, (req, res) => {
  res.json({
    user: req.user,
  });
});

// logout
app.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.json({ msg: "Вы вышли с системы!" });
});

// searchMovie
app.get("/search", (req, res) => {
  const q = req.query.q;

  try {
    db.query(
      "SELECT * FROM movies WHERE LOWER(genre) LIKE LOWER(?)",
      [`%${q}%`],
      (err, result) => {
        if (err) {
          return res.status(401).json({ msg: "Ошибка базы данных!" });
        }

        res.json(result);
      }
    );
  } catch (err) {
    console.log(err);
  }
});

// footerInfo
app.get("/footerinfo", (req, res) => {
  db.query("SELECT * FROM footer_info", (err, result) => {
    if (err) {
      return res.status(500).json({ msg: "Ошибка базы данных!" });
    }

    res.json(result);
  });
});

// getComments
app.get("/all/comments/:movieId", (req, res) => {
  const { movieId } = req.params;

  db.query(
    "SELECT * FROM comments WHERE movie_id = ?",
    [movieId],
    (err, result) => {
      if (err) {
        return res.status(401).json({ msg: "Ошибка базы данных!" });
      }

      res.json(result);
    }
  );
});

// addComments
app.post("/add/comments", (req, res) => {
  const { movie_id, message, username } = req.body;

  if (!movie_id || !message || !username) {
    return res.status(401).json({ msg: "Заполните все поля!" });
  }

  db.query(
    "INSERT INTO comments (movie_id, message, username) VALUES (?, ?, ?)",
    [movie_id, message, username],
    (err, result) => {
      if (err) {
        return res.status(500).json({ msg: "Данныне не отппралены!" });
      }

      res.json({ msg: "Комментарий добавлен!" });
    }
  );
});

// run server
app.listen(process.env.PORT, () => {
  console.log(`Сервер запущен: http://localhost:${process.env.PORT}`);
});
