import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Storytelling } from './components/Storytelling';
import { ProgramsExperience } from './components/ProgramsExperience';
import { Methodology } from './components/Methodology';
import { PrinciplesSection } from './components/PrinciplesSection';
import { Recognitions } from './components/Recognitions';
import { TrustSafety } from './components/TrustSafety';
import { EditorialGallery } from './components/EditorialGallery';
import { LocationSection } from './components/LocationSection';
import { TestimonialsPlaceholder } from './components/TestimonialsPlaceholder';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  useEffect(() => {
    const dismissPreloader = () => {
      document.documentElement.classList.add('fonts-loaded');
      const preloader = document.getElementById('boga-preloader');
      if (preloader) {
        preloader.classList.add('preloader-hidden');
        setTimeout(() => {
          if (preloader.parentNode) {
            preloader.parentNode.removeChild(preloader);
          }
        }, 500);
      }
    };

    if ('fonts' in document) {
      Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 800))
      ]).then(() => {
        setTimeout(dismissPreloader, 250);
      });
    } else {
      setTimeout(dismissPreloader, 350);
    }
  }, []);

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen flex flex-col selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Barra de navegación superior fija */}
      <Navbar />

      {/* Contenido principal */}
      <main className="w-full pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full">
          {/* Portada y llamado inicial */}
          <Hero />

          {/* Filosofía e identidad */}
          <Storytelling />

          {/* Programas formativos por edad con selector interactivo */}
          <ProgramsExperience />

          {/* Metodología y estructura académica */}
          <Methodology />

          {/* Formación de carácter: 10 principios bíblicos mensuales dinámicos */}
          <PrinciplesSection />

          {/* Reconocimientos oficiales y mérito */}
          <Recognitions />

          {/* Seguridad y cuidado integral para los padres */}
          <TrustSafety />

          {/* Galería viva en mosaico moderno */}
          <EditorialGallery />

          {/* Sede e instalaciones en Santo Domingo Oeste */}
          <LocationSection />

          {/* Comunidad y testimonios de familias */}
          <TestimonialsPlaceholder />

          {/* Banner final de conversión */}
          <FinalCTA />
        </div>
      </main>

      {/* Pie de página institucional */}
      <Footer />
    </div>
  );
};

export default App;
