import { useState } from "react";
import SearchBar from "./components/SearchBar";  

function App(){
  const [city, setCity] = useState(null);

  const handleSearch = (searchCity) => {
    setCity(searchCity)
    console.log("Aranan şehir:", searchCity)
  };

  return (
    <div style ={{maxWidth: 480, margin: "40px auto", padding: 16 }}>
      <h1 style= {{ textAlign:"center"}}> HAVA DURUMU </h1>
      <SearchBar onSearch={handleSearch}></SearchBar>
      {city && <p style={{marginTop :20}}> Aranan Şehir: {city}</p> }
    </div>
  );
}
export default App;