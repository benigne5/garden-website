import { 
  BookOpen, 
  Calendar, 
  Home, 
  Wrench, 
  Shovel, 
  Camera, 
  MessageSquare, 
  Video,
  ClipboardList
} from 'lucide-react';

export function Activities() {
  const mainActivities = [
    {
      id: 'open-gardens',
      title: 'Open Gardens',
      description: 'Explore inspiring gardens from our community members. Get ideas, share your own space, and connect with fellow gardening enthusiasts.',
      icon: Home,
      color: 'green'
    },
    {
      id: 'monthly-checklist',
      title: 'Monthly Gardening Checklist',
      description: 'Stay on top of your gardening tasks with our comprehensive monthly checklists. Never miss the perfect time to plant, prune, or harvest.',
      icon: Calendar,
      color: 'blue'
    },
    {
      id: 'greenhouse-tips',
      title: 'Greenhouse Tips',
      description: 'Master greenhouse gardening with expert tips on temperature control, ventilation, pest management, and year-round growing.',
      icon: ClipboardList,
      color: 'orange'
    },
    {
      id: 'maintenance',
      title: 'Garden Maintenance Advice',
      description: 'Keep your garden thriving with practical maintenance advice. From soil health to tool care, we cover all the essentials.',
      icon: Wrench,
      color: 'purple'
    },
    {
      id: 'allotment',
      title: 'Allotment Jobs',
      description: 'Manage your allotment effectively with seasonal job lists, planning guides, and tips for maximizing your plot\'s potential.',
      icon: Shovel,
      color: 'amber'
    }
  ];

  const additionalServices = [
    {
      id: 'plant-diary',
      title: 'Plant Diary & Progress Notes',
      description: 'Track your garden\'s progress with our digital diary feature. Log planting dates, growth milestones, and harvest yields.',
      icon: BookOpen
    },
    {
      id: 'photo-competitions',
      title: 'Photographic Competitions',
      description: 'Showcase your garden\'s beauty in our monthly photo competitions. Win prizes and gain recognition from the community.',
      icon: Camera
    },
    {
      id: 'surveys',
      title: 'Seasonal Surveys',
      description: 'Share your gardening experiences through our seasonal surveys. Help us improve our services and learn from the community.',
      icon: MessageSquare
    },
    {
      id: 'advice-talks',
      title: 'Online Advice Talks',
      description: 'Join live Q&A sessions with gardening experts. Get personalized advice and learn from experienced horticulturists.',
      icon: Video
    }
  ];

  const colorClasses = {
    green: 'bg-green-100 text-green-700 border-green-300',
    blue: 'bg-blue-100 text-blue-700 border-blue-300',
    orange: 'bg-orange-100 text-orange-700 border-orange-300',
    purple: 'bg-purple-100 text-purple-700 border-purple-300',
    amber: 'bg-amber-100 text-amber-700 border-amber-300'
  };

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl mb-4">Gardening Resources & Activities</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Beyond our gardening boxes, we offer a wealth of resources, activities, and 
          community features to support your gardening journey every step of the way.
        </p>
      </div>

      {/* Main Activities */}
      <section className="mb-16" aria-labelledby="main-activities-heading">
        <h2 id="main-activities-heading" className="text-3xl mb-8 text-center">
          Core Resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainActivities.map((activity) => {
            const Icon = activity.icon;
            const colorClass = colorClasses[activity.color as keyof typeof colorClasses];
            
            return (
              <article
                key={activity.id}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-lg ${colorClass} border-2 mb-4`}>
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl mb-3">{activity.title}</h3>
                <p className="text-gray-600">{activity.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Additional Services */}
      <section aria-labelledby="additional-services-heading">
        <h2 id="additional-services-heading" className="text-3xl mb-8 text-center">
          Community Features
        </h2>
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {additionalServices.map((service) => {
              const Icon = service.icon;
              
              return (
                <article
                  key={service.id}
                  className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 bg-green-100 p-3 rounded-lg">
                      <Icon className="w-6 h-6 text-green-700" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg mb-2">{service.title}</h3>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <div className="mt-16 bg-green-600 text-white rounded-xl p-8 md:p-12 text-center">
        <h2 className="text-3xl mb-4">Ready to Start Your Gardening Journey?</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Join our community of passionate gardeners and gain access to all our resources, 
          activities, and expert advice.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-green-600"
          >
            Get in Touch
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-block bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-green-600"
          >
            View Our Boxes
          </button>
        </div>
      </div>
    </div>
  );
}
