import React from "react";
import {
  Award,
  Users,
  Shield,
  Clock,
  Heart,
  Sparkles,
  Zap,
  CheckCircle,
  MapPin,
} from "lucide-react";
import banner from '../images/banner3.jpg'
import banner2 from '../images/banner5.jpg'
const AboutPage = () => {
  const bannerImage = banner;
  
  const stats = [
    { label: "Years of Excellence", value: "77+", icon: Clock },
    { label: "Happy Customers", value: "20,000+", icon: Users },
    { label: "Temple Celebrations", value: "60+", icon: Award },
    { label: "Locations", value: "2", icon: MapPin },
  ];

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description:
        "Every product undergoes rigorous safety testing and quality checks. We follow strict manufacturing protocols to ensure your celebrations are both spectacular and secure.",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description:
        "Blending traditional craftsmanship with modern innovation, each cracker is meticulously crafted to deliver vibrant colors, perfect timing, and memorable displays.",
    },
    {
      icon: Heart,
      title: "Customer Delight",
      description:
        "Your celebrations matter to us. From personalized recommendations to reliable delivery, we're committed to making every festival unforgettable for you and your loved ones.",
    },
    {
      icon: Sparkles,
      title: "Heritage & Innovation",
      description:
        "With roots dating back to 1948, we honor time-tested techniques while embracing new technologies to create fireworks that dazzle modern audiences.",
    },
  ];

  const milestones = [
    {
      year: "1948",
      title: "The Beginning",
      description: "Founded in Vlangaiman, starting our journey in fireworks manufacturing with a vision to illuminate celebrations.",
    },
    {
      year: "1980s",
      title: "Expansion Era",
      description: "Expanded operations and introduced innovative cracker designs, gaining recognition across Tamil Nadu.",
    },
    {
      year: "2000s",
      title: "Modern Innovation",
      description: "Invested in advanced safety equipment and eco-friendly manufacturing processes while maintaining traditional craftsmanship.",
    },
    {
      year: "Today",
      title: "Trusted Legacy",
      description: "Serving 20,000+ customers with 60+ temple partnerships, delivering joy to celebrations across India.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="top-100">
        <section
          className="relative h-screen flex items-center justify-center text-center overflow-hidden"
          style={{
            backgroundImage: `url(${bannerImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
          
          <div className="relative z-10 max-w-5xl px-6">
            <div className="inline-block mb-4 px-4 py-2 bg-orange-500/20 backdrop-blur-sm rounded-full border border-orange-400/30">
              <span className="text-orange-300 font-semibold text-sm">Lighting Up Lives Since 1948</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
              Crafting Celebrations,<br />Creating Memories
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              From a small workshop in Vlangaiman to becoming one of India's most trusted fireworks brands, 
              our passion for pyrotechnic excellence lights up every festival.
            </p>
          </div>
        </section>
      </div>
 
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block mb-4 px-4 py-1 bg-orange-100 rounded-full">
                <span className="text-orange-700 font-semibold text-sm">Our Story</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                A Legacy of Light & Wonder
              </h2>
              <div className="space-y-5 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  Founded in <span className="font-semibold text-orange-600">1948 in Vlangaiman</span>, Ramesh Fireworks 
                  began with a simple dream: to bring the magic of light and color to every celebration. What started 
                  as a modest workshop has blossomed into a trusted name synonymous with quality and safety.
                </p>
                <p className="text-lg">
                  For over seven decades, we've been part of India's most cherished moments—from intimate family 
                  Diwalis to grand temple festivals. Our commitment to excellence has earned us partnerships with 
                  <span className="font-semibold text-orange-600"> 60+ temples</span> and the trust of 
                  <span className="font-semibold text-orange-600"> 20,000+ families</span> nationwide.
                </p>
                <p className="text-lg">
                  Today, with two strategic locations serving customers across the region, we continue to honor 
                  traditional pyrotechnic artistry while embracing modern safety standards and eco-conscious practices.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                <span className="text-gray-800 font-medium">Licensed & Certified Manufacturing</span>
              </div>
              <div className="mt-3 flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                <span className="text-gray-800 font-medium">ISO-Compliant Safety Standards</span>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src ={banner2}
                  alt="Fireworks manufacturing excellence"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-orange-600 text-white p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold">77+</div>
                <div className="text-orange-100">Years of Trust</div>
              </div>
            </div>
          </div>
        </div>
      </section> 
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-1 bg-orange-100 rounded-full">
              <span className="text-orange-700 font-semibold text-sm">What Drives Us</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide every firework we create and every celebration we illuminate
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-4 w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section> 
    </div>
  );
};

export default AboutPage;