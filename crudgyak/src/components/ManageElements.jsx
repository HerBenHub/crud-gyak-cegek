import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./ManageElements.css";
 
export default function GetElements() {
  const [datas, setDatas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://retoolapi.dev/WCTMk4/data")
      .then((response) => response.json())
      .then((data) => setDatas(data));
  }, []);

  const handleSzerkeszt = async (id, e) => {
    const cardElement = e.target.closest(".datacard-item");

    const frissitettAdat = {
      Megnevezes: cardElement.querySelector('input[name="Megnevezes"]').value,
      Szekhely: cardElement.querySelector('input[name="Szekhely"]').value,
      Aktiv: cardElement.querySelector('input[name="Aktiv"]').checked,
      Toke: cardElement.querySelector('input[name="Toke"]').value,
    };

    try {
      const response = await axios.put(`https://retoolapi.dev/WCTMk4/data/${id}`, frissitettAdat);
      if (response.status === 200) {
        alert("Sikeres módosítás!");
        setDatas(datas.map(item => item.id === id ? response.data : item));
      }
    } catch (error) {
      console.error("Hiba a szerkesztés során:", error);
      alert("Hiba történt a mentéskor.");
    }
  };

  const handleTorol = async (id) => {
    if (window.confirm("Biztosan törölni szeretnéd?")) {
      try {
        const response = await axios.delete(`https://retoolapi.dev/WCTMk4/data/${id}`);
        if (response.status === 200) {
          alert("Sikeres törlés!");
          setDatas(datas.filter((data) => data.id !== id));
        }
      } catch (error) {
        console.error("Hiba a törlés során:", error);
      }
    }
  };

  const handleCreate = () => {
    navigate('/create');
  };

  return (
    <div className="datacard">
      <h1>Cégek</h1>
      <div className="button-group create-option">
        <button type="button" onClick={handleCreate}>Létrehoz</button>
      </div>
      <div className="datacard-list">
        {datas.map((data) => (
          <div key={data.id} className="datacard-item">
            <div className="field-group">
              <label>Megnevezés:</label>
              <input type="text" name="Megnevezes" defaultValue={data.Megnevezes} className="input-field" />
            </div>
            <div className="field-group">
              <label>Székhely:</label>
              <input type="text" name="Szekhely" defaultValue={data.Szekhely} className="input-field" />
            </div>
            <div className="field-group">
              <label>Tőke:</label>
              <input type="text" name="Toke" defaultValue={data.Toke} className="input-field" />
            </div>
            <div className="field-group checkbox-group">
              <label>Aktív:</label>
              <input type="checkbox" name="Aktiv" defaultChecked={data.Aktiv} className="input-field" />
            </div>

            <div className="button-group">
              <button type="button" onClick={(e) => handleSzerkeszt(data.id, e)}>
                Szerkeszt
              </button>
              <button type="button" className="delete-btn" onClick={() => handleTorol(data.id)}>
                Töröl
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}