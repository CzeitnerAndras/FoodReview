import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = ({ setToken }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        username,
        password,
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      navigate("/foods");
    } catch (error) {
      alert("Hibás jelszó!");
    }
  };

  return (
    <div className="login-wrapper">
      <h2 style={{ color: "white" }}>Bejelentkezés</h2>

      <form onSubmit={handleLogin} className="login-doboz" style={{ width: "300px" }}>
        <input
          type="text"
          placeholder="Név"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Jelszó"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="sarga-gomb">
          Mehet
        </button>
      </form>

      <div style={{ marginTop: "20px" }}>
        <Link to="/" className="vissza-link">
          Nincs még fiókom, regisztrálok
        </Link>
      </div>
    </div>
  );
};

export default Login;