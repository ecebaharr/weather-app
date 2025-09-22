import { useState } from "react";
export default function SearchBar({onSearch}){
    const [city, setCity]= useState("");
    
    const handleSumbit = (e)=> {
        e.preventDefault();
        if(!city.trim()) return;
        onSearch(city);
        setCity("");
    };

    return (
        <form onSubmit={handleSumbit}
        style={{ display: "flex", gap: "8px", marginTop: "16px"}}>
            <input type="text" 
            value ={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Lütfen şehir adını giriniz"
            style = {{ flex : "1", padding: "8px" }}
            />
            <button type= "submit" style= {{padding: "8px 16px"}}>
            Ara
            </button>
        </form>
    );

}