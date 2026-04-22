import { useNavigate } from "react-router-dom";
import logo from "../assets/NetflixLogo.svg";
import { useAuthContext } from "../context/AuthContext";
import "../css/login.css";

function Login() {
  const navigete = useNavigate();
  const { forms, setForms, login, status, user } = useAuthContext();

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
          <h3 className="text-login">Вход</h3>
          <button onClick={() => navigete("/")} className="btn-closed">
            X
          </button>
          <form onSubmit={(e) => login(e)} className="form-login">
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
              Войти
            </button>
          </form>
          <div className="text-new-register">
            Новичок на Netflix?
            <p
              onClick={() => navigete("/registration")}
              className="link-regist"
              to="/registration"
            >
              Зарегистрируйтесь сейчас.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
