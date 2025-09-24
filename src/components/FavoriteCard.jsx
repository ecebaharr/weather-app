import useSWR from "swr";

const WEATHER_KEY = "df74f16547611be82d7af0ffc72e5798";
const fetcher = (url) => fetch(url).then((res) => res.json()); 

function FavoriteCard({city}) {
    const {data} = useSWR (
        
       `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${WEATHER_KEY}&units=metric&lang=tr`,
     
    fetcher
  );
  if (!data) return null;
  return (
    <div style ={{
        minWidth : 120,
        padding: "12px",
        borderRadius: 12,
        backgroundColor: "#334165",
        color:"white",
        textAlign: "center",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2) ",
    }}>

    </div>
  )
    
}