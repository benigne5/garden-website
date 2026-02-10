import { ImageWithFallback } from './figma/ImageWithFallback';
import { Package, Calendar, Leaf, Sparkles } from 'lucide-react';

interface FeaturedBoxesProps {
  onViewAll?: () => void;
  showAll?: boolean;
}

export function FeaturedBoxes({ onViewAll, showAll = false }: FeaturedBoxesProps) {
  const boxes = [
    {
      id: 'oddbox',
      name: 'Oddbox',
      tagline: 'Reduce Waste, Grow Fresh',
      description: 'Wonky vegetables rejected by supermarkets deserve love too! Get weekly deliveries of perfectly imperfect produce, plus vegetable seeds to grow your own.',
      features: [
        'Wonky vegetables rejected by supermarkets',
        'Weekly deliveries',
        'Vegetable seeds included',
        'Exclusive blog with recipes and tips'
      ],
      icon: Package,
      color: 'orange',
      image: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdldGFibGUlMjBib3glMjBkZWxpdmVyeXxlbnwxfHx8fDE3NzA0NjI4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'flourish',
      name: 'Flourish',
      tagline: 'Seasonal Growth, Year-Round Joy',
      description: 'Four carefully curated boxes delivered throughout the year. Each box contains everything you need to flourish in each season.',
      features: [
        'Four boxes per year (seasonal)',
        'Seeds with seed trays',
        'Premium watering can',
        'Handmade cruelty-free soap'
      ],
      icon: Calendar,
      color: 'blue',
      image: 'https://images.unsplash.com/photo-1652556532846-c4a9e172c346?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW5pbmclMjB2ZWdldGFibGVzJTIwcGxhbnRzfGVufDF8fHx8MTc3MDQ2MjgxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'cottage',
      name: 'Cottage',
      tagline: 'Wild Beauty Every Month',
      description: 'Transform your garden into a cottage paradise with monthly deliveries of wildflower seeds and essential gardening supplies.',
      features: [
        'Monthly box deliveries',
        'Wild flower seeds',
        'Informative fact cards',
        'Seed markers and twine'
      ],
      icon: Leaf,
      color: 'green',
      image: 'https://images.unsplash.com/photo-1618153815798-99803e7f5d88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBmbG93ZXJzJTIwZ3JlZW5ob3VzZXxlbnwxfHx8fDE3NzA0NjI4MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const colorClasses = {
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-600',
      button: 'bg-orange-600 hover:bg-orange-700'
    },
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-600',
      button: 'bg-blue-600 hover:bg-blue-700'
    },
    green: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-600',
      button: 'bg-green-600 hover:bg-green-700'
    }
  };

  return (
    <section id="featured-boxes" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Our Gardening Boxes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our curated selection of gardening boxes, each designed to help you grow 
            with confidence. Whether you're a beginner or an experienced gardener, we have the 
            perfect box for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {boxes.map((box) => {
            const colors = colorClasses[box.color as keyof typeof colorClasses];
            const Icon = box.icon;
            
            return (
              <article
                key={box.id}
                className={`${colors.bg} border-2 ${colors.border} rounded-xl overflow-hidden hover:shadow-xl transition-shadow`}
              >
                <div className="relative h-48">
                  <ImageWithFallback
                    src={box.image}
                    alt={`${box.name} gardening box`}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-4 left-4 ${colors.text} bg-white p-2 rounded-full shadow-md`}>
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className={`text-2xl mb-2 ${colors.text}`}>{box.name}</h3>
                  <p className={`text-sm ${colors.text} mb-4 italic`}>{box.tagline}</p>
                  <p className="text-gray-700 mb-4">{box.description}</p>

                  <ul className="space-y-2 mb-6" role="list">
                    {box.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-700">
                        <span className={`${colors.text} mr-2 mt-0.5`} aria-hidden="true">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {showAll && (
          <div className="bg-white border-2 border-purple-200 rounded-xl p-8 text-center">
            <div className="flex justify-center mb-4">
              <Sparkles className="w-12 h-12 text-purple-600" aria-hidden="true" />
            </div>
            <h3 className="text-3xl mb-4 text-purple-600">Custom Boxes</h3>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Looking for something special? We create custom boxes for corporate subscriptions 
              and gifts. Perfect for team building, client appreciation, or special events.
            </p>
            <p className="text-gray-600 mb-6">
              Contact our team to discuss your requirements and create a bespoke gardening 
              experience tailored to your needs.
            </p>
            <a 
              href="#contact" 
              className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            >
              Get in Touch
            </a>
          </div>
        )}

        {!showAll && onViewAll && (
          <div className="text-center">
            <button
              onClick={onViewAll}
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              View All Boxes
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
