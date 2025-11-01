// src/components/TestimonialsSection.js

// Este componente muestra historias reales de impacto para generar confianza.
export default function TestimonialsSection() {

    // Datos de ejemplo. En el futuro, puedes cargar esto desde una base de datos.
    const testimonials = [
        {
            quote: "No teníamos qué comer, y la fundación llegó con un mercado y una palabra de aliento. Sentimos el amor de Dios a través de ellos.",
            name: "Familia Pérez",
            role: "Beneficiarios del Programa de Alimentos",
            initials: "FP" // Iniciales para el avatar de ejemplo
        },
        {
            quote: "Mi hijo pudo volver a estudiar gracias a la ayuda con los útiles escolares. Estoy eternamente agradecida por su apoyo.",
            name: "María González",
            role: "Madre de familia",
            initials: "MG"
        },
        {
            quote: "Más que una donación, es una inversión en esperanza. Ver el trabajo que hacen en la comunidad me inspira a seguir colaborando.",
            name: "Hermano Carlos",
            role: "Donante de la Iglesia",
            initials: "HC"
        }
    ];

    return (
        <section className="py-20 bg-white"> {/* Fondo blanco para alternar con otras secciones */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Título de la Sección */}
                <div className="text-center mb-16">
                    <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">Testimonios</h2>
                    <p className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Vidas que Hemos Tocado
                    </p>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                        Tu generosidad tiene un rostro e historias reales.
                    </p>
                </div>

                {/* Rejilla (Grid) de Tarjetas de Testimonio */}
                <div className="grid md:grid-cols-3 gap-8">

                    {testimonials.map((testimonial) => (
                        // Tarjeta de Testimonio Individual
                        <div
                            key={testimonial.name}
                            className="bg-gray-50 p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col"
                        >
                            {/* Icono de Comillas (decorativo y profesional) */}
                            <svg className="h-10 w-10 text-indigo-200" fill="currentColor" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6 18.272c0-3.239 1.96-5.405 5.58-6.104l.955-.173-1.011 4.545-.88.16C8.807 17.068 8 17.58 8 18.736v.536H6v-.999zm14 0c0-3.239 1.96-5.405 5.58-6.104l.955-.173-1.011 4.545-.88.16C22.807 17.068 22 17.58 22 18.736v.536h-2v-.999z" />
                            </svg>

                            {/* Texto del Testimonio (la cita) */}
                            <blockquote className="text-lg text-gray-700 italic mt-4 flex-grow">
                                "{testimonial.quote}"
                            </blockquote>

                            {/* Autor del Testimonio */}
                            <footer className="mt-6 flex items-center">
                                {/* Avatar de ejemplo (con iniciales) */}
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                                    <span className="text-xl font-bold text-indigo-600">{testimonial.initials}</span>
                                </div>
                                <div className="ml-4">
                                    <div className="text-base font-bold text-gray-900">{testimonial.name}</div>
                                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                                </div>
                            </footer>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}