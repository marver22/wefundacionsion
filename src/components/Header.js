// src/components/Header.js
import Link from 'next/link';

// Usaremos 'use client' si queremos añadir interactividad (ej. menú móvil)
// Por ahora, lo mantenemos simple.

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo o Nombre de la Fundación */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-3xl font-extrabold text-indigo-600">
              Fundación Sion
            </Link>
          </div>
          
          {/* Menú de Navegación (simple por ahora) */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="#mision" className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
                Nuestra Misión
              </Link>
              <Link href="#contacto" className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
                Contacto
              </Link>
              {/* Este botón es solo un ejemplo de un botón secundario de donación */}
              <Link href="#donar" className="bg-green-500 text-white hover:bg-green-600 px-4 py-2 rounded-md text-sm font-medium shadow">
                Donar
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}