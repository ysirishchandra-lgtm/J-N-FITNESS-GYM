import { useCallback, useState } from 'react';
import { useSmoothScroll } from './animations/scrollManager';
import { Footer } from './components/Footer/Footer';
import { LoadingExperience } from './components/LoadingExperience/LoadingExperience';
import { MobileQuickBar } from './components/MobileQuickBar/MobileQuickBar';
import { Navbar } from './components/Navbar/Navbar';
import { ScrollProgress } from './components/ScrollProgress/ScrollProgress';
import { About } from './sections/About/About';
import { Contact } from './sections/Contact/Contact';
import { CtaSection } from './sections/CtaSection/CtaSection';
import { Equipment } from './sections/Equipment/Equipment';
import { Gallery } from './sections/Gallery/Gallery';
import { Hero } from './sections/Hero/Hero';
import { PersonalTraining } from './sections/PersonalTraining/PersonalTraining';
import { Philosophy } from './sections/Philosophy/Philosophy';
import { Programs } from './sections/Programs/Programs';
import { Reviews } from './sections/Reviews/Reviews';

export function App() {
  const { scrollToTarget } = useSmoothScroll();
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <LoadingExperience onComplete={handleIntroComplete} />
      <ScrollProgress />

      <Navbar onNavigate={scrollToTarget} />

      <main id="main-content" tabIndex={-1}>
        <Hero introDone={introDone} onExplorePrograms={() => scrollToTarget('#programs')} />
        <About />
        <Equipment />
        <Programs />
        <PersonalTraining />
        <Philosophy />
        <Gallery />
        <Reviews />
        <CtaSection />
        <Contact />
      </main>

      <Footer onNavigate={scrollToTarget} onBackToTop={() => scrollToTarget(0)} />

      <MobileQuickBar />
    </>
  );
}

export default App;
