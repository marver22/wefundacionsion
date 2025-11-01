// src/components/ImpactChoiceSection.js
import DonationButton from './DonationButton';

export default function ImpactChoiceSection() {
    return (
        <section id="impacto" className="py-20 bg-gray-50"> {/* Fondo gris claro */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Título de la Sección */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Elige tu Impacto Hoy
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                        Cada donación, sin importar el tamaño, marca una diferencia real.
                        Elige la forma de ayuda que más toque tu corazón.
                    </p>
                </div>

                {/* Rejilla de Opciones (Nivel Compassion) */}
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

                    {/* Opción 1: Mercado */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col">
                        <h3 className="text-2xl font-bold text-indigo-600 mb-2">Un Mercado</h3>
                        <p className="text-4xl font-extrabold text-gray-900 mb-4">150 Bs.</p>
                        <p className="text-gray-600 mb-6 flex-grow">
                            Provee alimentos básicos y artículos de primera necesidad para una familia durante una semana.
                        </p>
                        <DonationButton
                            href="https://link-de-pago-150bs.com"
                            text="Donar Mercado"
                        />
                    </div>

                    {/* Opción 2: Kit Urgente (Destacado) */}
                    <div className="bg-indigo-700 text-white p-8 rounded-xl shadow-2xl border border-indigo-500 flex flex-col transform scale-105">
                        <span className="text-indigo-200 text-sm font-bold uppercase mb-2">Ayuda Urgente</span>
                        <h3 className="text-2xl font-bold text-white mb-2">Kit de Ayuda</h3>
                        <p className="text-4xl font-extrabold text-white mb-4">300 Bs.</p>
                        <p className="text-indigo-100 mb-6 flex-grow">
                            Cubre necesidades críticas como medicinas, ropa de abrigo o reparaciones urgentes para una familia en crisis.
                        </p>
                        {/* Botón especial para la tarjeta destacada */}
                        <DonationButton
                            href="https://link-de-pago-300bs.com"
                            text="Donar Kit Urgente"
                        />
                    </div>

                    {/* Opción 3: Apadrinamiento */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col">
                        <h3 className="text-2xl font-bold text-indigo-600 mb-2">Apadrinar</h3>
                        <p className="text-4xl font-extrabold text-gray-900 mb-4">500 Bs. / mes</p>
                        <p className="text-gray-600 mb-6 flex-grow">
                            Apoya de forma continua a una familia, asegurando su alimentación, salud y bienestar espiritual cada mes.
                        </p>
                        <DonationButton
                            href="https://link-de-pago-500bs.com"
                            text="Apadrinar Familia"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}