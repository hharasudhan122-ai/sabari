import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppProvider, useApp } from './contexts/AppContext';
import { ToastProvider } from './components/Toast';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import QuoteSection from './components/QuoteSection';
import ScrollProgress from './components/ScrollProgress';
import type { SpaceSceneType } from './data/quotes';
import './hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const {
    isPreloading,
    setIsPreloading,
    displayedQuotes,
    showRandomQuote,
    setSelectedCategory,
  } = useApp();

  const [, setHasStarted] = useState(false);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  // Handle preloader completion
  const handlePreloaderComplete = useCallback(() => {
    setIsPreloading(false);
  }, [setIsPreloading]);

  // Handle explore button click
  const handleExplore = useCallback(() => {
    setHasStarted(true);
    setTimeout(() => {
      const quotesSection = document.getElementById('quote-0');
      if (quotesSection) {
        gsap.to(window, {
          duration: 1.5,
          scrollTo: quotesSection,
          ease: 'power3.inOut',
        });
      }
    }, 100);
  }, []);

  // Handle navigation
  const handleNavigate = useCallback((section: string) => {
    // Reset selected category when navigating away from favorites
    setSelectedCategory(null);

    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setHasStarted(false);
    } else if (section === 'explore') {
      setHasStarted(true);
      const quotesSection = document.getElementById('quote-0');
      if (quotesSection) {
        quotesSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (section === 'favorites') {
      setHasStarted(true);
      setSelectedCategory('favorites');
    } else if (section === 'about') {
      // Scroll to about section if we add one
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [setSelectedCategory]);

  // Handle random quote
  const handleRandomQuote = useCallback(() => {
    setHasStarted(true);
    showRandomQuote();
    setTimeout(() => {
      const quoteSection = document.getElementById(`quote-${currentQuoteIndex}`);
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }, [showRandomQuote, currentQuoteIndex]);

  // Handle quote change in scroll
  const handleQuoteChange = useCallback((index: number, _scene: SpaceSceneType) => {
    setCurrentQuoteIndex(index);
  }, []);

  // Refresh ScrollTrigger on mount
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [displayedQuotes]);

  return (
    <div className="relative bg-dark-950 min-h-screen overflow-x-hidden">
      {/* Custom cursor */}
      <CustomCursor />

      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Navigation */}
      <Navigation
        onNavigate={handleNavigate}
        onRandomQuote={handleRandomQuote}
      />

      {/* Preloader */}
      <AnimatePresence>
        {isPreloading && (
          <Preloader onComplete={handlePreloaderComplete} />
        )}
      </AnimatePresence>

      {/* Main content */}
      {!isPreloading && (
        <>
          {/* Hero Section */}
          <Hero onExplore={handleExplore} />

          {/* Quotes Section */}
          {displayedQuotes.length > 0 && (
            <QuoteSection
              quotes={displayedQuotes}
              onQuoteChange={handleQuoteChange}
            />
          )}

          {/* Footer */}
          <footer className="relative z-10 py-20 text-center">
            <div className="glass max-w-xl mx-6 rounded-2xl p-8">
              <h3 className="font-heading text-2xl text-white mb-4">Keep Exploring</h3>
              <p className="font-body text-white/60 text-sm mb-6">
                Every quote carries the potential to transform your perspective.
              </p>
              <div className="flex items-center justify-center gap-2 text-white/40 text-xs">
                <span>Designed with</span>
                <span className="text-accent-gold">&#9829;</span>
                <span>for dreamers and thinkers</span>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AppProvider>
  );
}

export default App;
