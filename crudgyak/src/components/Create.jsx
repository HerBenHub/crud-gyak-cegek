import "./ManageElements.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Create() {
    const [datas, setDatas] = useState([]);
    const navigate = useNavigate();

    const handleCreate = async (e) => {
        const cardElement = e.target.closest('.datacard-list');

        const frissitettAdat = {
        Megnevezes: cardElement.querySelector('input[name="Megnevezes"]').value,
        Szekhely: cardElement.querySelector('input[name="Szekhely"]').value,
        Aktiv: cardElement.querySelector('input[name="Aktiv"]').checked,
        Toke: cardElement.querySelector('input[name="Toke"]').value,
        };

        try {
        const response = await axios.post(`https://retoolapi.dev/WCTMk4/data`, frissitettAdat);
            if (response.status === 201) {
                alert("Sikeres létrehozás!");
                setDatas([...datas, response.data]);
            }
        } catch (error) {
        console.error("Hiba a létrehozás során:", error);
        alert("Hiba történt a létrehozáskor.");
        }
  };

    return(
        <div className="datacard">
        <h1>Cégek</h1>
          <div className="datacard-list">
                <div className="field-group">
                  <label>Megnevezés:</label>
                  <input type="text" name="Megnevezes" className="input-field" />
                </div>
                <div className="field-group">
                  <label>Székhely:</label>
                  <input type="text" name="Szekhely" className="input-field" />
                </div>
                <div className="field-group">
                  <label>Tőke:</label>
                  <input type="text" name="Toke" className="input-field" />
                </div>
                <div className="field-group checkbox-group">
                  <label>Aktív:</label>
                  <input type="checkbox" name="Aktiv" className="input-field" />
                </div>

                <div className="button-group">
                  <button type="button" onClick={(e) => handleCreate(e)}>
                    Létrehoz
                  </button>
                  <button type="button" className="delete-btn" onClick={() => navigate('/')}>
                    Vissza
                  </button>
                </div>
          </div>
    </div>
    )
}