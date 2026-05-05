import Asiento from './Asiento';

export default function Sala({ asientos, precio, asientoSeleccionado, onSeleccionarAsiento, onVolver, peliculaTitulo }) {
  return (
    <div>
      <button 
        onClick={onVolver}
        className="mb-4 px-4 py-2 border rounded"
      >
        ← Volver
      </button>
      <h2 className="text-2xl font-bold mb-6">Sala - {peliculaTitulo}</h2>
      <div className="grid grid-cols-4 gap-4 mb-8">
        {asientos.map(asiento => (
          <Asiento
            key={asiento.id}
            asiento={asiento}
            precio={precio}
            isSeleccionado={asientoSeleccionado?.id === asiento.id}
            onSeleccionar={onSeleccionarAsiento}
          />
        ))}
      </div>
      {asientoSeleccionado && (
        <div className="border p-4 rounded-lg bg-gray-100">
          <p>Has seleccionado el asiento {asientoSeleccionado.id} para {peliculaTitulo}. Total a pagar: ${precio}</p>
        </div>
      )}
    </div>
  );
}