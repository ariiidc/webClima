const InformacionClima = () => {
  return (
    <div className="flex items-center text-white flex-col">
      <div className="flex flex-col">
        <h2 className=" text-3xl text-bold">Formosa</h2>
        <div className="flex justify-evenly">
          <small className="text-red-400">39</small>
          <small className="text-green-400">22</small>
          <small className="text-blue-400">78%</small>         
        </div>
      </div>
      <div className="flex gap-5 text-gray-300">
        <p className="">Temperatura: 32</p>
        <p className="">Sensacion: 35</p>
        
      </div>
      
    </div>
  );
};

export default InformacionClima;
