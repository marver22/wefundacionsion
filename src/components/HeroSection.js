// src/components/HeroSection.js
import DonationButton from './DonationButton'; // Importamos nuestro botón

export default function HeroSection() {
    return (
        // Usamos un fondo degradado sutil para hacerlo llamativo
        <section
            id="donar"
            className="bg-gradient-to-r from-indigo-50 via-white to-blue-50 py-24 sm:py-32"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Encabezado principal */}
                <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
                    Transforma Vidas con <span className="text-indigo-600">un Gesto</span> de Amor
                </h1>

                {/* Subtítulo (La Misión) */}
                <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
                    Tu donación hoy proporciona alimento, esperanza y un futuro mejor
                    para las familias más necesitadas de nuestra comunidad.
                </p>

                {/* Botón de Llamada a la Acción (CTA) */}
                <div className="mt-12">
                    <DonationButton />
                </div>
            </div>
        </section>
    );
}