import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const handleLearnMore = () => {
    const featuredSection = document.getElementById('featured-boxes');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1652556532846-c4a9e172c346?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW5pbmclMjB2ZWdldGFibGVzJTIwcGxhbnRzfGVufDF8fHx8MTc3MDQ2MjgxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Colorful garden with vegetables and plants"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl text-white mb-6">
          Grow Your Garden, Grow Your Future
        </h1>
        <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto">
          Curated gardening boxes delivered to your door. From wonky vegetables to wildflower 
          seeds, we help you cultivate a sustainable garden with confidence.
        </p>
        <button
          onClick={handleLearnMore}
          className="inline-flex items-center space-x-2 bg-green-600 text-white px-8 py-4 rounded-lg text-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          aria-label="Explore our gardening boxes"
        >
          <span>Explore Our Boxes</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
