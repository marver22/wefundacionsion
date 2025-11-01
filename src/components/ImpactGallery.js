// src/components/ImpactGallery.js
import Image from 'next/image';

// --- DATOS DE IMÁGENES DE EJEMPLO ---
// Debes reemplazar estos con tus propias fotos
const images = [
    { src: '/img/1.jpg', alt: 'Entrega de alimentos a una familia', span: 'col-span-2 row-span-2' },
    { src: '/img/2.jpg', alt: 'Niños sonriendo con útiles escolares', span: 'col-span-1 row-span-1' },
    { src: '/img/3.jpg', alt: 'Voluntario orando con un anciano', span: 'col-span-1 row-span-1' },
    { src: '/img/4.jpg', alt: 'Voluntarios preparando mercados', span: 'col-span-1 row-span-1' },
    { src: '/img/5.jpg', alt: 'Fachada de la iglesia', span: 'col-span-1 row-span-1' },
    { src: '/img/6.jpg', alt: 'Celebración comunitaria', span: 'col-span-2 row-span-1' },
];

export default function ImpactGallery() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Título de la Sección */}
                <div className="text-center mb-16">
                    <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">Galería</h2>
                    <p className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Viendo el Corazón de la Misión
                    </p>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
                        Una imagen vale más que mil palabras. Este es nuestro trabajo en acción,
                        hecho posible gracias a tu generosidad.
                    </p>
                </div>

                {/* Galería Asimétrica (Masonry Grid) 
          Usamos Next/Image para optimización automática.
        */}

                <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[250px] gap-4">
                    {images.map((image) => (
                        <div key={image.src} className={`relative rounded-xl overflow-hidden shadow-lg ${image.span}`}>
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill // 'fill' hace que la imagen cubra el div padre
                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                                className="object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                            />
                            {/* Opcional: Título sobre la imagen */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                                <p className="absolute bottom-4 left-4 text-white text-lg font-bold">
                                    {image.alt}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}