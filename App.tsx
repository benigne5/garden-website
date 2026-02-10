import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedBoxes } from './components/FeaturedBoxes';
import { Activities } from './components/Activities';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

type Page = 'home' | 'boxes' | 'activities' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <div className="min-h-screen bg-white">
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-green-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to main content
      </a>
      
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main id="main-content">
        {currentPage === 'home' && (
          <>
            <Hero />
            <section className="py-16 px-4 max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl mb-4">Welcome to Gardens</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Gardens is your trusted partner in cultivating beautiful, sustainable gardens. 
                  We deliver curated gardening boxes to beginners and keen gardeners across Europe, 
                  Asia, and New Zealand. From wonky vegetables to wildflower seeds, we help you grow 
                  with confidence and care for the environment.
                </p>
              </div>
            </section>
            <FeaturedBoxes onViewAll={() => setCurrentPage('boxes')} />
          </>
        )}
        
        {currentPage === 'boxes' && (
          <div className="pt-20">
            <FeaturedBoxes showAll={true} />
          </div>
        )}
        
        {currentPage === 'activities' && (
          <div className="pt-20">
            <Activities />
          </div>
        )}
        
        {currentPage === 'contact' && (
          <div className="pt-20">
            <Contact />
          </div>
        )}
      </main>
      
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}