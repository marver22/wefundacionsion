// src/app/page.js
// Esta es la nueva estructura profesional.

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ImpactChoiceSection from '@/components/ImpactChoiceSection'; // <-- NUEVO
import ImpactGallery from '@/components/ImpactGallery'; // <-- NUEVO
import TestimonialsSection from '@/components/TestimonialsSection';
import MissionSection from '@/components/MissionSection';
import TransparencySection from '@/components/TransparencySection'; // <-- NUEVO
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white"> {/* Fondo blanco base */}
      
      <Header />

      <main className="flex-grow">
        
        {/* 1. ATRACCIÓN: Un mensaje claro y directo */}
        <HeroSection />

        {/* 2. ACCIÓN: Opciones de impacto tangibles */}
        <ImpactChoiceSection />

        {/* 3. EMOCIÓN: Prueba visual del trabajo */}
        <ImpactGallery />
        
        {/* 4. CONFIANZA SOCIAL: Prueba de testimonios */}
        <TestimonialsSection />

        {/* 5. PROPÓSITO: Quiénes somos (ahora que confían) */}
        <MissionSection />

        {/* 6. CONFIANZA LÓGICA: Dónde va el dinero */}
        <TransparencySection />

      </main>

      <Footer />
    </div>
  );
}