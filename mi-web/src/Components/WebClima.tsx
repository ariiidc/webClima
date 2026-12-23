import { useState, useEffect } from "react";
import InputClima from "./InputClima";
export type Clima = {
  main: {
    temp: number;
    main: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
};
const WebClima = () => {
  const [clima, setClima] = useState<Clima | null>(null);
  useEffect(() => {
    consultarClima("Formosa");
  }, []);
  const consultarClima = async (zona: string) => {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${zona}&appid=fb9668b08537e585f4be8c94e91dee41&units=metric&lang=es`,
    );
    if (response.ok) {
      const datos: Clima = await response.json();
      setClima(datos);
    }
    else{
      alert("zona no encontrada o incorrecta")
    }
  };

  return (
    <div>
      <InputClima clima={clima} consultarClima={consultarClima}></InputClima>
    </div>
  );
};

export default WebClima;
