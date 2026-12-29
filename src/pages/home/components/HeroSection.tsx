
import { motion } from 'framer-motion';
import FloatingHearts from '../../../components/base/FloatingHearts';

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0">
        <img
          src="/media/photos/elegant-romantic-couple-in-love-09ba.webp"
          alt="Jacques and Sweetness"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      </div>

      {/* Floating Hearts */}
      <FloatingHearts count={10} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="lg:w-5/12"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-burgundy-600/30 to-gold-500/30 rounded-[3rem] blur-2xl"></div>
              <img
                src="/media/photos/beautiful-elegant-christian-couple-portrait-43d7.webp"
                alt="Jacques and Sweetness"
                className="relative rounded-[3rem] shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:w-7/12 text-center lg:text-left"
          >
            <motion.h1
              className="font-script text-6xl md:text-7xl lg:text-8xl text-white mb-6"
              animate={{
                textShadow: [
                  '0 0 20px rgba(241, 165, 19, 0.5)',
                  '0 0 40px rgba(241, 165, 19, 0.8)',
                  '0 0 20px rgba(241, 165, 19, 0.5)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Better Together
            </motion.h1>
            
            <h2 className="font-display text-3xl md:text-4xl text-white mb-6">
              A Life Lived in Christ
            </h2>

            <p className="font-sans text-lg text-white/90 leading-relaxed mb-8 max-w-2xl">
              Glorifying God by sharing the journey of a Christ-centered relationship, offering practical biblical advice, and fostering spiritual growth for individuals and couples seeking to honor Him in their relationships.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('our-story')}
                className="px-8 py-4 bg-burgundy-700 text-white font-sans font-semibold rounded-full hover:bg-burgundy-800 transition-all hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
              >
                Discover Our Story
              </button>
              <button
                onClick={() => scrollToSection('the-word')}
                className="px-8 py-4 bg-transparent border-2 border-gold-400 text-white font-sans font-semibold rounded-full hover:bg-gold-400 hover:text-burgundy-900 transition-all hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
              >
                Explore The Word
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <i className="ri-arrow-down-line text-3xl text-white/80"></i>
      </motion.div>
    </div>
  );
};

export default HeroSection;
