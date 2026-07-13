import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import FoodList from "./FoodList";
import AddFood from "./AddFood";
import FoodDetail from "./FoodDetail";
import Login from "./Login";
import Register from "./Register";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <Router>
      <div className="main-container">
        {token && (
          <nav id="navbar">
            <h1 className="cimsor">Étlap és Értékelések</h1>
            <div className="menulinkek">
              <Link to="/foods">Étlap</Link>
              <Link to="/add">Új étel</Link>
              <button onClick={logout} className="kilepes-btn">
                Kilépés
              </button>
            </div>
          </nav>
        )}

        <Routes>
          <Route path="/" element={token ? <Navigate to="/foods" /> : <Register />} />
          <Route path="/login" element={<Login setToken={setToken} />} />
          <Route path="/foods" element={token ? <FoodList token={token} /> : <Navigate to="/" />} />
          <Route path="/add" element={token ? <AddFood /> : <Navigate to="/" />} />
          <Route path="/food/:id" element={token ? <FoodDetail /> : <Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;