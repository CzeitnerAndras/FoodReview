import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddFood = () => {
  const history = useNavigate();

  const [kajaNev, setKajaNev] = useState("");
  const [leiras, setLeiras] = useState("");
  const [ar, setAr] = useState("");
  const [kat, setKat] = useState("Főétel");
  const [kep, setKep] = useState(null);

  const mentés = async (e) => {
    e.preventDefault();

    const adat = new FormData();
    adat.append("name", kajaNev);
    adat.append("description", leiras);
    adat.append("price", ar);
    adat.append("category", kat);
    adat.append("image", kep);

    try {
      await axios.post("http://localhost:5000/api/foods", adat, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Kész!");
      history("/foods");
    } catch (error) {
      console.log(error);
      alert("Hiba történt.");
    }
  };

  return (
    <div className="uj-kaja-form">
      <h2 style={{ color: "white", borderBottom: "1px solid #444", paddingBottom: "10px" }}>
        Új kaja felvétele
      </h2>

      <form onSubmit={mentés} style={{ marginTop: "20px" }}>
        
        <label>Étel neve:</label>
        <input 
            className="input-mezo" 
            type="text" 
            value={kajaNev} 
            onChange={e => setKajaNev(e.target.value)} 
            required 
        />

        <label>Rövid leírás:</label>
        <textarea 
            className="input-mezo" 
            style={{ height: "80px" }}
            value={leiras} 
            onChange={e => setLeiras(e.target.value)} 
            required 
        />

        <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ width: '50%' }}>
                <label>Ár (Ft):</label>
                <input 
                    className="input-mezo" 
                    type="number" 
                    value={ar} 
                    onChange={e => setAr(e.target.value)} 
                    required 
                />
            </div>
            <div style={{ width: '50%' }}>
                <label>Kategória:</label>
                <select className="input-mezo" value={kat} onChange={e => setKat(e.target.value)}>
                    <option>Leves</option>
                    <option>Főétel</option>
                    <option>Desszert</option>
                </select>
            </div>
        </div>

        <label>Kép feltöltése:</label>
        <input 
            className="input-mezo" 
            type="file" 
            onChange={e => setKep(e.target.files[0])} 
            required 
            style={{ padding: '5px' }}
        />

        <button type="submit" className="sarga-gomb" style={{ marginTop: '25px', fontSize: '16px' }}>
          Mentés az adatbázisba
        </button>
      </form>
    </div>
  );
};

export default AddFood;