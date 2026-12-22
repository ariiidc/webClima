import InformacionClima from "./InformacionClima";

const InputClima = () => {
  return (
    <div>
      <section>
        <form action="">
          <label htmlFor="clima" className="block m-5 text-center text-gray-300 text-2xl">Ingrese una localidad</label>
          <div className="flex justify-center m-5">
            <input
              id="clima"
              name="clima"
              className="bg-gray-800 p-5 rounded text-white rounded-l-xl rounded-y-xl "
              type="text"
              placeholder="Ej: Buenos Aires"
            />
            <button
              type="submit"
              className="bg-purple-900  p-5 rounded-r-xl rounded-y-xl text-gray-900"
            >
              Enviar
            </button>
          </div>
        </form>
      </section>
      <section>
        <InformacionClima></InformacionClima>
      </section>
    </div>
  );
};

export default InputClima;
