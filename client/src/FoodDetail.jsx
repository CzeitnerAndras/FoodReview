import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import trashIcon from "./assets/trash.png";

export default function FoodDetail() {
  const { id } = useParams();
  const [obj, setObj] = useState(null); 
  const [hsz, setHsz] = useState([]);
  const [nev, setNev] = useState("");
  const [pont, setPont] = useState(5);
  const [szoveg, setSzoveg] = useState("");

  useEffect(() => {
    betoltes();
  }, [id]);

  const betoltes = async () => {
    try {
      const valasz = await axios.get("http://localhost:5000/api/foods/" + id);
      setObj(valasz.data.food);
      setHsz(valasz.data.reviews);
    } catch (e) {
      console.log("Hiba:", e);
    }
  };

  const kuldes = async (e) => {
    e.preventDefault();
    if(szoveg.length < 3) {
        alert("Túl rövid a vélemény!");
        return;
    }
    try {
      await axios.post(`http://localhost:5000/api/foods/${id}/reviews`, {
        reviewerName: nev,
        rating: pont,
        comment: szoveg
      });
      setNev("");
      setSzoveg("");
      betoltes(); 
    } catch (err) {
      alert("Hiba történt mentéskor.");
    }
  };

  const kommentTorles = async (reviewId) => {
    if (confirm("Biztos törlöd ezt a véleményt?")) {
      try {
        await axios.delete("http://localhost:5000/api/reviews/" + reviewId);
        betoltes();
      } catch (e) {
        alert("Nem sikerült törölni.");
      }
    }
  };

  if (!obj) return <div style={{ padding: '20px' }}>Töltés...</div>;

  return (
    <div className="main-container">
      <Link to="/foods" className="vissza-gomb">
         &lt; Vissza a listához
      </Link>

      <div className="reszletek-doboz">
        <div>
            <img src={"http://localhost:5000" + obj.imageUrl} className="nagy-kep" alt="kaja" />
        </div>
        <div>
            <span className="kategoria-cimke">{obj.category}</span>
            <h1 style={{ color: '#ff9f43', margin: '10px 0' }}>{obj.name}</h1>
            <h2 style={{ color: '#ff6b6b' }}>{obj.price} Ft</h2>
            
            <p style={{ lineHeight: '1.6', color: '#ccc' }}>{obj.description}</p>
            
            <div className="atlag-doboz">
                Átlag: <span style={{ color: 'gold', fontWeight: 'bold' }}>{obj.averageRating ? obj.averageRating.toFixed(1) : "0.0"}</span>
                <span style={{ fontSize: '13px', marginLeft: '10px', color: '#888' }}>({hsz.length} értékelés)</span>
            </div>
        </div>
      </div>

      <div className="velemeny-container">

        <div className="velemeny-form">
            <h3>Írj véleményt!</h3>
            <form onSubmit={kuldes}>
                <div className="input-sor">
                    <input 
                        className="input-mezo" 
                        placeholder="A Te neved" 
                        value={nev} 
                        onChange={e => setNev(e.target.value)} 
                        required 
                    />
                    <select 
                        className="input-mezo" 
                        value={pont} 
                        onChange={e => setPont(Number(e.target.value))} 
                        style={{ width: '150px' }}
                    >
                        <option value="5">5 - Szuper</option>
                        <option value="4">4 - Jó</option>
                        <option value="3">3 - Közepes</option>
                        <option value="2">2 - Rossz</option>
                        <option value="1">1 - Borzasztó</option>
                    </select>
                </div>
                <textarea 
                    className="input-mezo" 
                    placeholder="Írd le a tapasztalatodat..." 
                    value={szoveg} 
                    onChange={e => setSzoveg(e.target.value)} 
                    required 
                    style={{ minHeight: '80px' }}
                />
                <button className="sarga-gomb" style={{ width: 'auto', padding: '10px 30px' }}>Küldés</button>
            </form>
        </div>

        <h3>Vélemények ({hsz.length})</h3>
        
        {hsz.length === 0 && <p style={{ color: '#777' }}>Még senki nem írt semmit.</p>}

        {hsz.map((item, index) => (
            <div key={index} className="komment-kartya">
                <div className="komment-fejlec">
                    <strong style={{ color: '#ff9f43' }}>{item.reviewerName}</strong>
                    <div style={{ color: 'gold' }}>
                        {'★'.repeat(item.rating)}
                    </div>
                    <img
                      src={trashIcon}
                      alt="Törlés"
                      className="kuka-ikon"
                      onClick={() => kommentTorles(item._id)}
                    />
                </div>
                <p style={{ color: '#ddd', margin: '5px 0' }}>{item.comment}</p>
                <small style={{ color: '#666' }}>
                    {new Date(item.createdAt).toLocaleDateString()}
                </small>
            </div>
        ))}

        <div style={{ height: '50px' }}></div>
      </div>
    </div>
  );
}