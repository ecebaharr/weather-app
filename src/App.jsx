import { useState, useEffect } from "react";
import useSWR from "swr";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

const WEATHER_KEY = "df74f16547611be82d7af0ffc72e5798";
const fetcher = (url) => fetch(url).then((res) => res.json());

function App() {
  const [city, setCity] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const [showPicker, setShowPicker] = useState(false);
  const [countries, setCountries] = useState([]);
  const [country, setCountry] = useState("");
  const [cities, setCities] = useState([]);
  const [cityPick, setCityPick] = useState("");

  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.data) {
          setCountries(data.data);
        }
      })
      .catch((err) => console.error("Ülke-şehir listesi alınamadı", err));
  }, []);

  useEffect(() => {
    if (!country) return;
    const selected = countries.find((c) => c.country === country);
    if (selected) {
      setCities(selected.cities);
    } else {
      setCities([]);
    }
  }, [country, countries]);

  const { data, error } = useSWR(
    city
      ? `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${WEATHER_KEY}&units=metric&lang=tr`
      : null,
    fetcher
  );

  const addFavorite = (entry) => {
    if (!entry) return;
    if (favorites.includes(entry)) return;
    if (favorites.length >= 5) {
      alert("En fazla 5 favori ekleyebilirsiniz!");
      return;
    }
    setFavorites([...favorites, entry]);
  };

  const removeFavorite = (entry) => {
    setFavorites(favorites.filter((f) => f !== entry));
    if (city === entry) setCity(null);
  };

  return (
    <div
      style={{
         
    minHeight: "100vh",
    width: "100vw",
    background: darkMode
      ? "linear-gradient(135deg, #1e293b, #0f172a)"
      : "linear-gradient(135deg, #f8fafc, #e2e8f0)",
    color: darkMode ? "white" : "#111827",
    display: "flex",
    justifyContent: "center",  
    alignItems: "center",       
    fontFamily: "Arial, sans-serif",
    transition: "all 0.3s ease-in-out",
  }}
>

     
      <div
  style={{
    width: "100%",
    maxWidth: "500px",
    padding: "24px",
    borderRadius: "16px",
    backgroundColor: darkMode ? "#1e293b" : "white",
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",   
  }}
>

        <h1
          style={{
            textAlign: "center",
            marginBottom: 20,
            fontSize: "28px",
            fontWeight: "bold",
          }}
        >
          🌦️ Hava Durumu
        </h1>

        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              padding: "10px 20px",
              borderRadius: 30,
              border: "none",
              backgroundColor: darkMode ? "#facc15" : "#334155",
              color: darkMode ? "#111827" : "white",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "14px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              transition: "0.2s",
            }}
          >
            {darkMode ? " Light Mode" : " Dark Mode"}
          </button>
        </div>

        <SearchBar onSearch={setCity} />

        {error && (
          <p style={{ color: "red", textAlign: "center" }}>Şehir bulunamadı!</p>
        )}
        {data && data.cod === "404" && (
          <p style={{ color: "red", textAlign: "center" }}>Şehir bulunamadı!</p>
        )}
        {!data && city && !error && (
          <p style={{ textAlign: "center" }}>
            Aradığınız şehri size getiriyoruz...
          </p>
        )}
        {data && data.cod !== "404" && (
          <div style={{ marginTop: 20 }}>
            <WeatherCard data={data} />
          </div>
        )}

        {city && (
          <div style={{ textAlign: "center", marginTop: 12 }}>
            <button
              onClick={() => addFavorite(city)}
              style={{
                padding: "8px 16px",
                borderRadius: 30,
                border: "none",
                backgroundColor: "#3b86f6ff",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              }}
            >
              ⭐ Favorilere Ekle
            </button>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button
            onClick={() => setShowPicker(!showPicker)}
            style={{
              padding: "8px 16px",
              borderRadius: 30,
              border: "none",
              backgroundColor: "#10b981",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
          >
            ➕ Favori Şehir Ekle
          </button>
        </div>

        {showPicker && (
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "center",
              alignItems: "center",
             marginTop: 16,
              flexWrap: "wrap",
            }}
          >
            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setCityPick("");
              }}
              style={{
                padding: 8,
                borderRadius: 8,
                border: "1px solid #ccc",
                minWidth: 160,
              }}
            >
              <option value="">Ülke seç...</option>
              {countries.map((c) => (
                <option key={c.country} value={c.country}>
                  {c.country}
                </option>
              ))}
            </select>

            <select
              disabled={!country}
              value={cityPick}
              onChange={(e) => setCityPick(e.target.value)}
              style={{
                padding: 8,
                borderRadius: 8,
                border: "1px solid #ccc",
                minWidth: 180,
              }}
            >
              <option value="">
                {country ? "Şehir seç..." : "Önce ülke seç"}
              </option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                addFavorite(cityPick);
                setCityPick("");
                setShowPicker(false);
              }}
              style={{
                padding: "8px 16px",
                borderRadius: 30,
                border: "none",
                backgroundColor: "#f97316",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              }}
            >
              ⭐ Ekle
            </button>
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
             marginTop: 24,
          }}
        >
          {favorites.map((fav) => (
            <div
              key={fav}
              style={{
                display: "center",
                alignItems: "center",
                backgroundColor: "#3b82f6",
                color: "white",
                padding: "6px 14px",
                borderRadius: "9999px",
                fontSize: "14px",
                fontWeight: "500px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              }}
            >
              <span
                onClick={() => setCity(fav)}
                style={{
                  cursor: "pointer",
                  marginRight: "10px",
                }}
              >
                {fav}
              </span>
              <button
                onClick={() => removeFavorite(fav)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
