import logo from "../assets/NetflixLogo.svg";
import { useAuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../css/register.css";

function Register() {
  const { forms, setForms, status, register, user } = useAuthContext();
  const navigete = useNavigate();

  return (
    <>
      <div className="wrapper-section-login">
        <div className="wrapper-header">
          <img
            onClick={() => navigete("/")}
            src={logo}
            alt="logo"
            className="logo"
          />
        </div>
        <div className="wrapper-login">
          <h3 className="text-login">Регистрация</h3>
          <button onClick={() => navigete("/")} className="btn-closed">
            X
          </button>
          <form onSubmit={(e) => register(e)} className="form-login">
            <div className="group-input">
              <input
                value={forms.name}
                onChange={(e) =>
                  setForms((prev) => ({ ...prev, name: e.target.value }))
                }
                id="name"
                type="text"
                placeholder=" "
              />
              <label htmlFor="name">Имя</label>
            </div>
            <div className="group-input">
              <input
                value={forms.email}
                onChange={(e) =>
                  setForms((prev) => ({ ...prev, email: e.target.value }))
                }
                id="email"
                type="text"
                placeholder=" "
              />
              <label htmlFor="email">Email</label>
            </div>
            <div className="group-input">
              <input
                value={forms.password}
                onChange={(e) =>
                  setForms((prev) => ({ ...prev, password: e.target.value }))
                }
                type="password"
                id="password"
                placeholder=" "
              />
              <label htmlFor="password">Пароль</label>
            </div>

            {status && (
              <p className={`status ${user ? "active" : ""}`}>{status}</p>
            )}

            <button type="submit" className="btn-form-login">
              Зарегистрироватся
            </button>
          </form>
          <div className="text-new-register">
            Войти в аккаунт Netflix?
            <p
              onClick={() => navigete("/login")}
              className="link-regist"
              to="/login"
            >
              Вход
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
