import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

import Saludo from './Saludo';
import TarjetaPerfil from './TarjetaPerfil';
import Interruptor from './Interruptor';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      {/* Ejercicio 1: Saludo */}
      <Saludo nombre="Mundo" />
      <Saludo nombre="Leon" />
      <Saludo nombre="Sofia" />

      {/* Ejercicio 2: Tarjetas de Perfil */}
      <TarjetaPerfil
        nombre="Leon"
        edad={30}
        urlImagen="./src/assets/leo.jpg"
      />
      <TarjetaPerfil
        nombre="Sofia"
        edad={2}
        urlImagen="./src/assets/maria.jpg"
      />

      {/* Ejercicio 3: Interruptor */}
      <Interruptor />
    </>
  );
}

export default App;