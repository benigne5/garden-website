import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: 'general', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl mb-4">Get in Touch</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Have questions about our boxes, need gardening advice, or want to arrange a custom 
          corporate subscription? We'd love to hear from you!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <section aria-labelledby="contact-info-heading">
          <h2 id="contact-info-heading" className="text-3xl mb-6">
            Contact Information
          </h2>
          
          <div className="space-y-6 mb-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-green-700" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg mb-1">Our Locations</h3>
                <p className="text-gray-600">
                  We operate across Europe, Asia, and New Zealand
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-green-700" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg mb-1">Email Us</h3>
                <a 
                  href="mailto:hello@gardens.com" 
                  className="text-green-600 hover:text-green-700 transition-colors"
                >
                  hello@gardens.com
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-green-700" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg mb-1">Call Us</h3>
                <p className="text-gray-600">
                  +44 (0) 20 1234 5678 (Europe)
                </p>
                <p className="text-gray-600">
                  +64 (0) 9 123 4567 (New Zealand)
                </p>
              </div>
            </div>
          </div>

          {/* Custom Boxes Info */}
          <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
            <h3 className="text-xl mb-3 text-purple-700">Custom Boxes for Corporate Clients</h3>
            <p className="text-gray-700 mb-4">
              Looking to order custom gardening boxes for your team, clients, or special event? 
              We create bespoke boxes tailored to your requirements.
            </p>
            <p className="text-sm text-gray-600">
              Please select "Custom Box Inquiry" in the form and provide details about your needs.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className="text-3xl mb-6">
            Send Us a Message
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm mb-2 text-gray-700">
                Your Name <span className="text-red-500" aria-label="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                aria-required="true"
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm mb-2 text-gray-700">
                Email Address <span className="text-red-500" aria-label="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                aria-required="true"
              />
            </div>

            {/* Subject Field */}
            <div>
              <label htmlFor="subject" className="block text-sm mb-2 text-gray-700">
                Subject <span className="text-red-500" aria-label="required">*</span>
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                aria-required="true"
              >
                <option value="general">General Inquiry</option>
                <option value="custom-box">Custom Box Inquiry</option>
                <option value="subscription">Subscription Question</option>
                <option value="delivery">Delivery Issue</option>
                <option value="advice">Gardening Advice</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-sm mb-2 text-gray-700">
                Message <span className="text-red-500" aria-label="required">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                aria-required="true"
                placeholder="Tell us about your inquiry..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitted}
              className="w-full bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              aria-label={submitted ? 'Message sent successfully' : 'Send message'}
            >
              {submitted ? (
                <span>Message Sent! ✓</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-5 h-5" aria-hidden="true" />
                </>
              )}
            </button>

            {submitted && (
              <div 
                className="bg-green-50 border-2 border-green-300 rounded-lg p-4 text-green-700 text-center"
                role="alert"
                aria-live="polite"
              >
                Thank you for contacting Gardens! We'll get back to you within 24 hours.
              </div>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
