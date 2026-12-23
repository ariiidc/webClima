import type { Clima } from "./WebClima";
const InformacionClima = ({clima}:{
  clima: Clima | null 
}) => {
  if (clima === null){
    return null
  }
  return (
    <div className="flex items-center text-white flex-col">
      <div className="flex flex-col">
        <div className="flex justify-evenly">
          <p className="text-red-400">{clima.main.temp_max} °C</p>
          <p className="text-green-400">{clima.main.temp_min} °C</p>
          <p className="text-blue-400">{clima.main.humidity}%</p>         
        </div>
      </div>
      <div className="flex flex-col gap-5 text-gray-300">
        <p className="">Temperatura {clima.main.temp} °C</p>
        <p className="">Sensacion Termica {clima.main.feels_like} °C</p>
        
      </div>
      
    </div>
  );
};

export default InformacionClima;
