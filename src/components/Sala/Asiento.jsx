export default function Asiento({ asiento, precio, isSeleccionado, onSeleccionar }) {
  const handleClick = () => {
    if (asiento.ocupado) return;
    onSeleccionar(asiento);
  };

  return (
    <button
      disabled={asiento.ocupado}
      onClick={handleClick}
      className={`p-2 border rounded ${
        asiento.ocupado 
          ? 'bg-gray-300 cursor-not-allowed' 
          : isSeleccionado
            ? 'bg-blue-500 text-white'
            : 'bg-green-500 text-white'
      }`}
    >
      {asiento.id} - ${precio}
    </button>
  );
}