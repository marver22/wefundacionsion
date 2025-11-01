// src/components/HeroSection.js
import Link from 'next/link';

export default function HeroSection() {
    return (
        // Fondo más profesional, menos genérico.
        <section
            className="relative bg-gray-900 text-white py-32 sm:py-48"
        >
            {/* Imagen de fondo (reemplazar con una foto real de la fundación) */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{ backgroundImage: "url('/images/hero-background.jpg')" }}
            ></div>
            {/* Capa oscura */}
            <div className="absolute inset-0 bg-black opacity-30"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">

                {/* Encabezado Nivel Compassion: Corto, directo, enfocado en el "tú" */}
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                    Tú puedes <span className="text-indigo-400">Restaurar</span> la Esperanza
                </h1>

                <p className="mt-6 text-xl text-gray-200 max-w-3xl mx-auto">
                    Ayúdanos a llevar ayuda esencial y el amor de Cristo a las familias más vulnerables de nuestra comunidad.
                </p>

                {/* Botón de Llamada a la Acción MODIFICADO */}
                <div className="mt-12">
                    <Link href="#impacto" passHref>
                        <button
                            className="
                bg-indigo-500 
                hover:bg-indigo-600 
                text-white 
                font-bold 
                py-4 
                px-10 
                rounded-lg 
                shadow-xl 
                hover:shadow-2xl 
                transition 
                duration-300 
                ease-in-out 
                transform 
                hover:scale-105
                text-xl
                uppercase
                tracking-wider
              "
                        >
                            Elige tu Impacto
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
}