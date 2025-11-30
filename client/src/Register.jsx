import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const regisztracio = async (e) => {
    e.preventDefault();
    console.log("regisztracio inditasa...");

    try {
      await axios.post("http://localhost:5000/api/register", {
        username: user,
        password: pass,
      });
      nav("/login");
    } catch (err) {
      console.log(err);
      alert("Valami hiba volt (lehet foglalt a név?)");
    }
  };

  return (
    <div className="login-wrapper">
      <h1 style={{ color: "white", marginBottom: "20px" }}>Regisztráció</h1>

      <form onSubmit={regisztracio} className="login-doboz" style={{ width: "320px" }}>
        <input
          type="text"
          placeholder="Felhasználónév"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Jelszó"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          required
        />
        
        <button type="submit" className="sarga-gomb">
          Fiók létrehozása
        </button>
      </form>

      <div style={{ marginTop: "30px", textAlign: 'center' }}>
        <p style={{ color: "#aaa", fontSize: '14px' }}>Van már fiókod?</p>
        <Link to="/login">
            <button className="sarga-gomb" style={{ marginTop: '5px' }}>
                Belépés inkább
            </button>
        </Link>
      </div>
    </div>
  );
}