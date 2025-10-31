function TarjetaPerfil({ nombre, edad, urlImagen }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem', borderRadius: '8px' }}>
      <img src={urlImagen} alt={`Foto de ${nombre}`} style={{ width: '150px', borderRadius: '50%' }} />
      <h2>{nombre}</h2>
      <p>Edad: {edad} años</p>
    </div>
  );
}

export default TarjetaPerfil;



