import { useState } from 'react';

function Interruptor() {
  const [estaEncendido, setEstaEncendido] = useState(false);

  const estiloLuz = {
    width: '100px',
    height: '100px',
    backgroundColor: estaEncendido ? 'green' : 'red',
    margin: '1rem auto',
    borderRadius: '50%',
    transition: 'background-color 0.3s'
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={estiloLuz}></div>
      <button onClick={() => setEstaEncendido(!estaEncendido)}>
        {estaEncendido ? 'Apagar' : 'Encender'}
      </button>
    </div>
  );
}

export default Interruptor;