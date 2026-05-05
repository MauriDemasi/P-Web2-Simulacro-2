import Header from './components/Header/Header';
import Cartelera from './components/Cartelera/Cartelera';
import Sala from './components/Sala/Sala';
import Footer from './components/Footer/Footer';
import peliculasData from './data/peliculas.json';
import disponibilidadData from './data/disponibilidad.json'
import { useState } from 'react';

function App() {

  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [asientoSeleccionado, setAsientoSeleccionado] = useState(null);

  const obtenerAsientos = () => {
    if(peliculaSeleccionada) {
      const disponibilidad = disponibilidadData.disponibilidad.find(
        d => d.peliculaId === peliculaSeleccionada.id
      );
      return disponibilidad ? disponibilidad.asientos : [];
    }
    return [];
  };
  const handleSeleccionarPelicula = (pelicula) => {
    setPeliculaSeleccionada(pelicula);
    setAsientoSeleccionado(null);
  };
  const handleSeleccionarAsiento = (asiento) => {
    if(asiento.ocupado) return;
    setAsientoSeleccionado(asiento);
  };
  
  const handleVolver = () => {
    setPeliculaSeleccionada(null);
    setAsientoSeleccionado(null);
  };

 
return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8 h-3/4">
        {!peliculaSeleccionada ? (
          <Cartelera 
            peliculas={peliculasData.peliculas} 
            onSeleccionarPelicula={handleSeleccionarPelicula} 
          />
        ) : (
          <Sala 
            asientos={obtenerAsientos()} 
            precio={peliculaSeleccionada.precio}
            peliculaTitulo={peliculaSeleccionada.titulo}
            asientoSeleccionado={asientoSeleccionado}
            onSeleccionarAsiento={handleSeleccionarAsiento}
            onVolver={handleVolver}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
