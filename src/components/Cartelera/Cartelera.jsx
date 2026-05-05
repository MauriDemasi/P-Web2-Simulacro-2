import { AlarmClockCheck } from "lucide-react";

export default function Cartelera({ peliculas, onSeleccionarPelicula }) {
  return (
    <div className="h-3/4">
      <h2 className="text-3xl font-bold mb-6 text-center">Cartelera</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full">
        {peliculas.map(pelicula => (
          <div 
            key={pelicula.id} 
            className="border p-4 rounded-lg cursor-pointer hover:shadow-lg"
            onClick={() => onSeleccionarPelicula(pelicula)}
          >
            <img src={pelicula.img} alt={pelicula.titulo} className="w-full h-3/4 object-cover mb-4" />
            <h3 className="text-xl text-center font-bold text-blue-700">{pelicula.titulo}</h3>
            <p className="text-gray-600"><span><AlarmClockCheck /></span>{pelicula.horario}</p>
            <p className="text-xl font-bold">${pelicula.precio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}