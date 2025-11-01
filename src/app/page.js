// src/app/page.js
// Esta es nuestra página de inicio. Actúa como el "director de orquesta".

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import Footer from '@/components/Footer';
import MissionSection from '@/components/MissionSection'; // Crearemos este también
import TestimonialsSection from '@/components/TestimonialsSection'; // <-- 1. AÑADE ESTE IMPORT

export default function HomePage() {
  return (
    // Usamos 'flex flex-col' para asegurarnos de que el footer se empuje hacia abajo
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* 1. Encabezado */}
      <Header />

      {/* Contenido principal de la página */}
      <main className="flex-grow">
        
        {/* 2. Sección Hero (La más importante para donaciones) */}
        <HeroSection />

        {/* 3. Sección de Misión (Qué hacemos) */}
        <MissionSection />

        {/* 4. Sección de Testimonios (NUEVA) */}
        <TestimonialsSection /> {/* <-- 2. AÑADE ESTA LÍNEA */}

        {/* Aquí irían las otras secciones que quieras agregar:
          - <TestimonialsSection /> (Historias de éxito)
          - <ImpactSection /> (A quién ayudamos)
        */}

      </main>

      {/* 4. Pie de Página */}
      <Footer />
    </div>
  );
}