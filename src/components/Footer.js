// src/components/Footer.js
export default function Footer() {
  return (
    <footer id="contacto" className="bg-gray-800 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-4">Fundación Sion</h3>
        <p className="mb-2">Dirección de la Iglesia, Ciudad, País</p>
        <p className="mb-4">contacto@fundacionsion.org | +12 345 6789</p>
        <p className="text-gray-400">
          &copy; {new Date().getFullYear()} Fundación Sion. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}