
import { motion } from 'framer-motion';
import FloatingHearts from '../../../components/base/FloatingHearts';

const OurStory = () => {
  const timeline = [
    {
      date: '2019',
      title: 'First Meeting',
      description: 'God orchestrated our paths to cross in the most beautiful way. From the first conversation, we knew there was something special about our connection.',
      image: '/media/photos/romantic-couple-first-meeting-moment-4b0d.webp',
    },
    {
      date: '2020',
      title: 'Growing in Faith Together',
      description: 'Through prayer, worship, and studying God\'s Word together, our relationship deepened. We learned to put Christ at the center of everything we do.',
      image: '/media/photos/christian-couple-praying-together-holding-de41.webp',
    },
    {
      date: '2021',
      title: 'Move to Canada',
      description: 'A new chapter began as we moved to Canada, trusting God\'s plan for our lives. This journey strengthened our faith and commitment to each other.',
      image: '/media/photos/couple-starting-new-life-adventure-e1ba.webp',
    },
    {
      date: '2023',
      title: 'Ministry Launch',
      description: 'God called us to share our journey and help others build Christ-centered relationships. Better Together was born from our desire to glorify Him.',
      image: '/media/photos/couple-leading-worship-ministry-speaking-ea3e.webp',
    },
  ];

  const gallery = [
    '/media/photos/elegant-christian-couple-outdoor-date-734c.webp',
    '/media/photos/couple-worship-prayer-session-together-d5d3.webp',
    '/media/photos/romantic-couple-cooking-together-in-491e.webp',
    '/media/photos/christian-couple-reading-bible-together-da8e.webp',
    '/media/photos/elegant-couple-dressed-up-for-889d.webp',
    '/media/photos/couple-enjoying-outdoor-picnic-beautiful-b248.webp',
  ];

  return (
    <div className="relative bg-gradient-to-b from-white via-blush-50 to-white py-24 overflow-hidden">
      <FloatingHearts count={12} />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-script text-6xl md:text-7xl text-burgundy-800 mb-4">
            Our Love Story
          </h2>
          <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
            A journey of faith, love, and God's perfect timing
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* Timeline */}
        <div className="relative mb-32">
          {/* Curved Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-gold-400 via-burgundy-400 to-gold-400 transform -translate-x-1/2 hidden lg:block"></div>

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative flex flex-col lg:flex-row items-center gap-8 mb-20 ${
                index % 2 === 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content Card */}
              <div className="lg:w-5/12">
                <div className="bg-white rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-burgundy-600 to-gold-500 rounded-full flex items-center justify-center">
                      <span className="font-display text-xl font-bold text-white">{item.date}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-burgundy-800">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-sans text-base text-gray-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Center Node */}
              <div className="hidden lg:block lg:w-2/12 flex-shrink-0">
                <motion.div
                  className="w-6 h-6 bg-gold-500 rounded-full mx-auto border-4 border-white shadow-lg"
                  whileHover={{ scale: 1.5 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gold-400 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              </div>

              {/* Image */}
              <div className="lg:w-5/12">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative rounded-[2rem] overflow-hidden shadow-xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/50 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Photo Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="font-script text-5xl text-burgundy-800 mb-4">
              Our Journey in Pictures
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="relative rounded-3xl overflow-hidden shadow-lg cursor-pointer group"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/70 via-burgundy-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                  <i className="ri-heart-fill text-3xl text-white"></i>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Directors' Bios */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Jacques */}
          <div className="text-center">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-burgundy-600 to-gold-500 rounded-full blur-xl opacity-30"></div>
              <div className="relative w-48 h-48 mx-auto rounded-full border-4 border-gold-500 overflow-hidden shadow-xl">
                <img
                  src="/media/photos/professional-portrait-of-confident-christian-a4e4.webp"
                  alt="Jacques Mofa"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 className="font-script text-4xl text-burgundy-800 mb-2">Jacques Mofa</h3>
            <p className="font-display text-xl text-gold-600 mb-4">Co-Director</p>
            <p className="font-sans text-base text-gray-700 leading-relaxed max-w-md mx-auto">
              A devoted follower of Christ with a heart for serving others. Jacques believes in leading with love, integrity, and biblical wisdom. His passion is helping men understand their God-given role as spiritual leaders and protectors in their relationships and families.
            </p>
          </div>

          {/* Sweetness */}
          <div className="text-center">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-blush-500 to-gold-500 rounded-full blur-xl opacity-30"></div>
              <div className="relative w-48 h-48 mx-auto rounded-full border-4 border-blush-400 overflow-hidden shadow-xl">
                <img
                  src="/media/photos/professional-portrait-of-elegant-christian-dac0.webp"
                  alt="Kendra Netam Maeva Leslie"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h3 className="font-script text-4xl text-burgundy-800 mb-2">Kendra Netam "Sweetness"</h3>
            <p className="font-display text-xl text-blush-600 mb-4">Co-Director</p>
            <p className="font-sans text-base text-gray-700 leading-relaxed max-w-md mx-auto">
              A woman of faith, grace, and strength. Sweetness embodies the Proverbs 31 woman, dedicated to cultivating a peaceful home and supporting her partner spiritually. Her mission is to inspire women to embrace their God-given purpose with confidence and love.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OurStory;
