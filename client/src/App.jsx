import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Moviepage from "./pages/Moviepage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path={`/movie/:title`} element={<Moviepage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registration" element={<Register />} />
    </Routes>
  );
}

export default App;
