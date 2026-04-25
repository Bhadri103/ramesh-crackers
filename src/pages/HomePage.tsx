import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductTable from "../components/HomeProductsPage";
import banner1 from "../images/banner1.jpg";
import banner2 from "../images/banner2.jpg";
import banner3 from "../images/banner3.jpg";
import banner4 from "../images/banner4.jpg";
import banner5 from "../images/banner5.jpg";
import banner6 from "../images/banner6.jpg";
import banner7 from "../images/banner7.jpg";
import CategoriesSection from '../components/CategoriesSection'
import { motion } from "framer-motion";
const HomePage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [particles, setParticles] = useState([]);

  const images = [
    banner1,
    banner2,
    banner3,
    banner4,
    banner5,
    banner6,
    banner7,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Sky shot particle animation with burst effect
  useEffect(() => {
    const createParticle = () => {
      const colors = [
        "#FFD700",
        "#FF6B6B",
        "#4ECDC4",
        "#FFA500",
        "#FF69B4",
        "#00FF00",
        "#FF1493",
        "#00CED1",
      ];
      return {
        id: Math.random(),
        x: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 2,
        duration: 2.5 + Math.random() * 1.5,
      };
    };

    const particleInterval = setInterval(() => {
      setParticles((prev) => [...prev, createParticle()].slice(-20));
    }, 350);

    return () => clearInterval(particleInterval);
  }, []);

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/918778275569?text=Hi, I would like to inquire about your products",
      "_blank"
    );
  };

  return (
    <div>
      <style>{`
        @keyframes skyShot {
          0% {
            transform: translateY(100vh) scale(0.3);
            opacity: 1;
          }
          60% {
            opacity: 1;
          }
          75% {
            transform: translateY(15vh) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(10vh) scale(0.1);
            opacity: 0;
          }
        }

        @keyframes burst {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
          }
          20% {
            transform: scale(2) rotate(90deg);
            opacity: 1;
          }
          50% {
            transform: scale(3) rotate(180deg);
            opacity: 0.6;
          }
          100% {
            transform: scale(0.5) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes burstParticle {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.5), 0 0 60px rgba(255, 165, 0, 0.3);
          }
          50% {
            text-shadow: 0 0 30px rgba(255, 215, 0, 1), 0 0 60px rgba(255, 215, 0, 0.8), 0 0 90px rgba(255, 165, 0, 0.6);
          }
        }

        @keyframes slideInLeft {
          from {
            transform: translateX(-100px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            transform: translateY(40px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.3;
            transform: scale(0.5);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .particle {
          animation: skyShot var(--duration) ease-out forwards;
          animation-delay: var(--delay);
        }

        .burst-ring {
          animation: burst calc(var(--duration) * 0.4) ease-out forwards;
          animation-delay: calc(var(--delay) + var(--duration) * 0.75);
        }

        .hero-title {
          animation: slideInLeft 1s ease-out;
        }

        .hero-subtitle {
          animation: fadeInUp 1s ease-out 0.3s backwards;
        }

        .hero-buttons {
          animation: fadeInUp 1s ease-out 0.6s backwards;
        }

        .glow-text {
          animation: glow 2.5s ease-in-out infinite;
        }

        .float-element {
          animation: float 4s ease-in-out infinite;
        }

        .shimmer-effect {
          position: relative;
          overflow: hidden;
        }

        .shimmer-effect::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          animation: shimmer 3s infinite;
        }
      `}</style>  
      <section
        className="top-100 relative overflow-hidden transition-all duration-1000 h-[100vh] flex items-center"
        style={{
          backgroundImage: `url(${images[currentIndex]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Enhanced Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-purple-900/40 to-black/80"></div>

        {/* Sky Shot Particles with Burst Effect */}
        {particles.map((particle) => (
          <div key={particle.id}>
            {/* Main Rocket Trail */}
            <div
              className="particle absolute w-2 h-8 rounded-full"
              style={{
                left: `${particle.x}%`,
                background: `linear-gradient(to top, ${particle.color}, transparent)`,
                boxShadow: `0 0 20px ${particle.color}, 0 0 40px ${particle.color}`,
                "--duration": `${particle.duration}s`,
                "--delay": `${particle.delay}s`,
              }}
            />

            {/* Burst Particles (8 directions) */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
              const rad = (angle * Math.PI) / 180;
              const distance = 60 + Math.random() * 40;
              const tx = Math.cos(rad) * distance;
              const ty = Math.sin(rad) * distance;

              return (
                <div
                  key={idx}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    left: `${particle.x}%`,
                    top: "15vh",
                    backgroundColor: particle.color,
                    boxShadow: `0 0 10px ${particle.color}`,
                    animation: `burstParticle ${
                      particle.duration * 0.5
                    }s ease-out forwards`,
                    animationDelay: `${
                      particle.delay + particle.duration * 0.75
                    }s`,
                    "--tx": `${tx}px`,
                    "--ty": `${ty}px`,
                  }}
                />
              );
            })}
          </div>
        ))}

        {/* Floating Sparkles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full float-element"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                backgroundColor: ["#FFD700", "#FFA500", "#FF69B4", "#00CED1"][
                  Math.floor(Math.random() * 4)
                ],
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 3}s`,
                opacity: 0.7,
                boxShadow: "0 0 10px currentColor",
                animation: `sparkle ${
                  2 + Math.random() * 2
                }s ease-in-out infinite, float ${
                  3 + Math.random() * 3
                }s ease-in-out infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full px-6 md:px-10 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full">
            {/* LEFT CONTENT */}
            <div className="space-y-6 text-center lg:text-left w-full">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white drop-shadow-lg"
              >
                Ignite Your
                <span className="block text-yellow-300 animate-pulse">
                  Festive Spirit
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Explore eco-friendly, premium fireworks designed for joy and
                safety. Light up the sky, share the happiness, and make every
                celebration unforgettable!
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-6"
              >
                <Link
                  to="/products"
                  className="bg-yellow-400 text-red-900 font-bold px-8 py-3 rounded-full shadow-xl hover:scale-105 hover:bg-yellow-300 transition-all"
                >
                  Shop Now
                </Link>
                <button className="border-2 border-yellow-400 text-yellow-300 font-semibold px-8 py-3 rounded-full hover:bg-yellow-400 hover:text-red-900 transition-all">
                  Explore More
                </button>
              </motion.div>

              {/* Carousel Indicators */}
              <div className="flex justify-center lg:justify-start space-x-2 mt-8">
                {images.map((_: any, index: number) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    whileHover={{ scale: 1.2 }}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-yellow-300 scale-125 shadow-lg"
                        : "bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT IMAGE PREVIEW (optional) */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="hidden lg:flex justify-center"
            >
              <img
                src={images[currentIndex]}
                alt="Festival fireworks"
                className="rounded-3xl shadow-2xl border-4 border-yellow-300/40 w-[90%] object-cover max-h-[550px]"
              />
            </motion.div>
          </div>
        </div>
      </section>
      <section>
        <ProductTable />
      </section>
      <section>
        <CategoriesSection />
      </section>
    </div>
  );
};

export default HomePage;
