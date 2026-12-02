import React, { useState, useEffect, lazy, Suspense } from 'react';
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

const TermsOfServiceModal = lazy(() =>
  import('./components/TermsOfServiceModal').then((module) => ({ default: module.TermsOfServiceModal }))
);
const PrivacyPolicyModal = lazy(() =>
  import('./components/PrivacyPolicyModal').then((module) => ({ default: module.PrivacyPolicyModal }))
);
const RegistrationPage = lazy(() =>
  import('./components/RegistrationPage').then((module) => ({ default: module.RegistrationPage }))
);

const normalizePath = (pathname: string): string => {
  const clean = pathname.toLowerCase().replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
};

export const App: React.FC = () => {
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  const navigateTo = (path: string) => {
    window.history.pushState(null, '', path);
    const normalized = normalizePath(path.split('#')[0]);
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
        new Promise((resolve) => setTimeout(resolve, 600))
      ]).then(() => {
        setTimeout(dismissPreloader, 80);
      });
    } else {
      setTimeout(dismissPreloader, 150);
    }

    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#terminos') {
        setShowTerms(true);
      } else if (hash === '#privacidad') {
        setShowPrivacy(true);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Manejo de historial del navegador (botón atrás / adelante)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Actualización de título, descripción y URL canónica según la ruta activa
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    const canonicalLink = document.querySelector('link[rel="canonical"]');

    if (currentPath === '/inscripcion') {
      document.title = 'Inscripción en línea | Boga Swim Academy';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Completa el formulario de inscripción en línea de Boga Swim Academy en Santo Domingo Oeste. Clases de natación desde 1 año hasta adultos con técnica y valores.'
        );
      }
      if (canonicalLink) {
        canonicalLink.setAttribute('href', 'https://bogaswimacademy.com/inscripcion');
      }
    } else {
      document.title = 'Boga Swim Academy | Formación acuática y valores';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Academia de natación en Santo Domingo Oeste que une la excelencia técnica en el agua con formación integral de carácter y principios de vida.'
        );
      }
      if (canonicalLink) {
        canonicalLink.setAttribute('href', 'https://bogaswimacademy.com/');
      }
    }
  }, [currentPath]);

  // Intercepción global de enlaces internos para navegación fluida SPA
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href) return;

      // Ignorar enlaces externos, tel y mailto
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('tel:') || href.startsWith('mailto:')) {
        return;
      }

      if (href === '/inscripcion' || href === '/inscripcion/') {
        e.preventDefault();
        navigateTo('/inscripcion');
      } else if (href === '/' || href === '') {
        e.preventDefault();
        navigateTo('/');
      } else if (href.startsWith('/#') || (href.startsWith('#') && currentPath !== '/')) {
        e.preventDefault();
        const hash = href.includes('#') ? href.substring(href.indexOf('#')) : '';
        navigateTo('/' + hash);
        if (hash) {
          setTimeout(() => {
            const el = document.querySelector(hash);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 150);
        }
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [currentPath]);

  const isRegistration = currentPath === '/inscripcion';

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen flex flex-col selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Barra de navegación superior fija */}
      <Navbar isHome={!isRegistration} />

      {/* Contenido principal según la ruta */}
      <main className="w-full pt-20 bg-surface flex-1">
        {isRegistration ? (
          <Suspense fallback={<div className="w-full bg-surface min-h-screen" />}>
            <RegistrationPage onBackToHome={() => navigateTo('/')} />
          </Suspense>
        ) : (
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
        )}
      </main>

      {/* Pie de página institucional */}
      <Footer
        onOpenTerms={() => setShowTerms(true)}
        onOpenPrivacy={() => setShowPrivacy(true)}
      />

      {/* Modales legales conforme a la legislación de República Dominicana */}
      {showTerms && (
        <Suspense fallback={null}>
          <TermsOfServiceModal
            isOpen={showTerms}
            onClose={() => {
              setShowTerms(false);
              if (window.location.hash === '#terminos') {
                history.replaceState(null, '', window.location.pathname);
              }
            }}
          />
        </Suspense>
      )}
      {showPrivacy && (
        <Suspense fallback={null}>
          <PrivacyPolicyModal
            isOpen={showPrivacy}
            onClose={() => {
              setShowPrivacy(false);
              if (window.location.hash === '#privacidad') {
                history.replaceState(null, '', window.location.pathname);
              }
            }}
          />
        </Suspense>
      )}
    </div>
  );
};

export default App;
