import "./App.css";
import WebClima from "./Components/WebClima";

function App() {
  return (
    <>
      <div className="flex flex-col">
        <main className="flex-1  min-h-screen bg-gray-900">
          <WebClima></WebClima>
        </main>
      </div>
    </>
  );
}

export default App;
