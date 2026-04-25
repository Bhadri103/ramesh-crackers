import React from 'react';
import { AlertTriangle, Shield, Users, Eye, Flame, Heart, FileText, Phone } from 'lucide-react';

const SafetyTipsPage = () => {
  const generalSafety = [
    'Always read instructions carefully before use',
    'Keep a bucket of water or sand nearby',
    'Never attempt to relight a dud firecracker',
    'Maintain safe distance from fireworks while lighting',
    'Light only one firework at a time',
    'Never hold fireworks in your hand while lighting',
    'Wear cotton clothes to avoid fire hazards',
    'Keep pets indoors during fireworks'
  ];

  const forChildren = [
    'Children should always be supervised by adults',
    'Only sparklers and safe crackers for children under 8',
    'Teach children to hold sparklers away from body',
    'No running while holding lit sparklers',
    'Children should wear closed shoes during celebrations',
    'Keep first aid kit readily available'
  ];

  const storage = [
    'Store crackers in cool, dry place',
    'Keep away from heat sources and direct sunlight',
    'Store in original packaging',
    'Keep away from electrical appliances',
    'Do not store in living areas',
    'Check expiry dates before use'
  ];

  const emergencySteps = [
    {
      title: 'In Case of Fire',
      steps: [
        'Pour water or sand on the fire immediately',
        'Move away from the area quickly',
        'Call fire department if fire spreads',
        'Never use water on electrical fires'
      ]
    },
    {
      title: 'In Case of Injury',
      steps: [
        'Move the injured person to safety',
        'Pour cold water on burns immediately',
        'Do not apply ice directly to burns',
        'Seek medical attention for serious injuries'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AlertTriangle className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Safety First</h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Your safety is our top priority. Follow these essential guidelines to ensure 
              a safe and enjoyable fireworks experience for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8 bg-yellow-50 border-l-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1 mr-3 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Safety Notice</h3>
              <p className="text-yellow-700">
                Fireworks can be dangerous if not handled properly. Please read all safety instructions 
                carefully and ensure adult supervision at all times. If you're unsure about any aspect 
                of firework safety, please contact our experts for guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* General Safety Tips */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Shield className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">General Safety Guidelines</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Essential safety measures that everyone should follow when handling fireworks
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {generalSafety.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                <div className="bg-green-100 rounded-full p-1 mt-0.5">
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <p className="text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Children Safety */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Child Safety</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Special precautions and guidelines for keeping children safe during celebrations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {forChildren.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 bg-white rounded-lg shadow-sm">
                <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                  <Heart className="h-4 w-4 text-blue-600" />
                </div>
                <p className="text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Storage Guidelines */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <FileText className="h-8 w-8 text-orange-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Storage Guidelines</h2>
              </div>
              <p className="text-gray-600 mb-6">
                Proper storage is crucial for maintaining the quality and safety of your fireworks. 
                Follow these guidelines to ensure your crackers remain safe and effective.
              </p>
              <div className="space-y-3">
                {storage.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-orange-100 rounded-full p-1 mt-0.5">
                      <Shield className="h-4 w-4 text-orange-600" />
                    </div>
                    <p className="text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1684188/pexels-photo-1684188.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Safe storage"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Procedures */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Flame className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Emergency Procedures</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Know what to do in case of accidents or emergencies
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {emergencySteps.map((emergency, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                  {emergency.title}
                </h3>
                <ol className="space-y-2">
                  {emergency.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start space-x-3">
                      <span className="bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">
                        {stepIndex + 1}
                      </span>
                      <p className="text-gray-700">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact for Help */}
      <section className="py-16 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Phone className="h-12 w-12 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Need Help or Have Questions?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Our safety experts are available 24/7 to help you with any safety concerns or questions 
            about proper usage of our products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+918778275569"
              className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Call: +91 877 827 5569
            </a>
            <button
              onClick={() => window.open('https://wa.me/918778275569?text=Hi, I need help with fireworks safety', '_blank')}
              className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              WhatsApp Safety Expert
            </button>
          </div>
        </div>
      </section>

      {/* Legal Notice */}
      <section className="py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              <strong>Legal Notice:</strong> Ramesh Fireworks is not responsible for accidents or injuries 
              resulting from improper use of fireworks. Always follow safety guidelines and local laws.
            </p>
            <p>
              Fireworks should only be used by adults or under strict adult supervision. 
              Check local regulations before using fireworks in your area.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SafetyTipsPage;