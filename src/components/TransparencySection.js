// src/components/TransparencySection.js

// Icono de Escudo de Confianza (un componente SVG simple)
function ShieldCheckIcon() {
    return (
        <svg className="h-16 w-16 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
    );
}

export default function TransparencySection() {
    return (
        <section className="py-20 bg-gray-50"> {/* Fondo gris claro */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center">

                    <ShieldCheckIcon />

                    <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Tu Donación en Acción
                    </h2>
                    <p className="mt-6 text-xl text-gray-700">
                        En la Fundación Sion, estamos comprometidos con la mayordomía
                        que Dios nos ha encomendado.
                    </p>
                    <div className="mt-8 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
                        <p className="text-2xl font-bold text-indigo-600">
                            El 100% de tu Donación va Directo al Campo
                        </p>
                        <p className="mt-4 text-gray-600">
                            Gracias al apoyo generoso y los voluntarios de nuestra iglesia,
                            todos nuestros costos administrativos y operativos ya están cubiertos.
                            Esto significa que cada boliviano que tú donas se destina
                            íntegramente a comprar alimentos, medicinas y ayuda para las familias que lo necesitan.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}