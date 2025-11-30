import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function FoodList({ token }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/foods")
      .then(res => setItems(res.data))
      .catch(err => console.log(err));
  }, []);

  const deleteItem = async (id) => {
    if (confirm("Biztos törlöd?")) {
      try {
        await axios.delete("http://localhost:5000/api/foods/" + id);
        setItems(items.filter((i) => i._id !== id));
      } catch (err) {
        alert("Hiba volt");
      }
    }
  };

  return (
    <div>
      {items.length === 0 && <p>Nincs még semmi feltöltve...</p>}

      <div className="kaja-grid">
        {items.map((item) => (
          <div key={item._id} className="kaja-kartya">
            <img
              src={"http://localhost:5000" + item.imageUrl}
              alt={item.name}
              className="kaja-kep"
            />
            
            <div className="infok">
              <div>
                <h3>{item.name}</h3>
                <p className="ar">{item.price} Ft</p>
                <small>{item.category}</small>
              </div>

              <div style={{ marginTop: "10px", color: "gold" }}>
                {item.averageRating ? "★ " + item.averageRating.toFixed(1) : "Nincs értékelés"}
              </div>

              <div className="gombok-wrapper">
                <Link to={"/food/" + item._id}>
                  <button className="reszletek-btn">Megnyitás</button>
                </Link>

                {token && (
                  <button onClick={() => deleteItem(item._id)} className="torles-btn">
                    Törlés
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}