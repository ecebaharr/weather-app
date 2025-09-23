export default function WeatherCard({ data }) {
  if (!data) return null;

  return (
    <div style={{ marginTop: 20, padding: 16, border: "1px solid #ccc", borderRadius: 8, textAlign: "center" }}>
      <h2>{data.name}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt={data.weather[0].description}
      />
      <p>{data.weather[0].description}</p>
      <p style={{ fontSize: 24 }}>{data.main.temp} °C</p>
      <p>Nem: {data.main.humidity}%</p>
    </div>
  );
}
