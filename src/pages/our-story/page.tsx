import { motion } from 'framer-motion';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import FloatingHearts from '../../components/base/FloatingHearts';

const OurStoryPage = () => {
  const timeline = [
    {
      date: '2019',
      title: 'First Meeting',
      description: 'God orchestrated our paths to cross in the most beautiful way. From the first conversation, we knew there was something special about our connection. It was a divine appointment that would change our lives forever.',
      image: '/media/photos/romantic-couple-first-meeting-moment-582b.webp',
    },
    {
      date: '2020',
      title: 'Growing in Faith Together',
      description: 'Through prayer, worship, and studying God\'s Word together, our relationship deepened. We learned to put Christ at the center of everything we do. Every challenge became an opportunity to grow closer to God and each other.',
      image: '/media/photos/christian-couple-praying-together-in-c355.webp',
    },
    {
      date: '2021',
      title: 'Move to Canada',
      description: 'A new chapter began as we moved to Canada, trusting God\'s plan for our lives. This journey strengthened our faith and commitment to each other. We discovered that home isn\'t a place, but wherever we are together with God.',
      image: '/media/photos/couple-starting-new-life-adventure-ecbb.webp',
    },
    {
      date: '2023',
      title: 'Ministry Launch',
      description: 'God called us to share our journey and help others build Christ-centered relationships. Better Together was born from our desire to glorify Him. We felt the calling to serve couples and individuals seeking to honor God in their relationships.',
      image: '/media/photos/couple-leading-worship-ministry-together-ee7e.webp',
    },
    {
      date: '2024',
      title: 'Community Growth',
      description: 'Our community expanded as more couples joined our Saturday worship sessions. We witnessed countless testimonies of transformed relationships and renewed faith. God\'s faithfulness continues to amaze us.',
      image: '/media/photos/diverse-group-of-couples-in-ee44.webp',
    },
    {
      date: '2025',
      title: 'Expanding Our Reach',
      description: 'Through online platforms and resources, we\'re reaching couples worldwide. Our mission to glorify God through relationships continues to grow, touching lives across continents and cultures.',
      image: '/media/photos/couple-working-together-on-laptop-0986.webp',
    },
  ];

  const gallery = [
    '/media/photos/elegant-christian-couple-outdoor-date-2883.webp',
    '/media/photos/couple-worship-prayer-session-together-34f4.webp',
    '/media/photos/romantic-couple-cooking-together-in-47c0.webp',
    '/media/photos/christian-couple-reading-bible-together-c027.webp',
    '/media/photos/elegant-couple-dressed-up-for-924c.webp',
    '/media/photos/couple-enjoying-outdoor-picnic-in-e46a.webp',
    '/media/photos/couple-dancing-together-in-elegant-93c9.webp',
    '/media/photos/christian-couple-volunteering-together-at-ceb5.webp',
    '/media/photos/couple-watching-sunset-together-on-d0fc.webp',
    '/media/photos/couple-celebrating-together-with-cake-9d37.webp',
    '/media/photos/couple-hiking-together-in-beautiful-2105.webp',
    '/media/photos/couple-relaxing-at-home-reading-2444.webp',
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/media/photos/romantic-christian-couple-portrait-in-7af9.webp"
            alt="Our Story"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
        </div>
        
        <FloatingHearts count={15} />
        
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-script text-7xl md:text-8xl mb-6"
          >
            Our Love Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xl md:text-2xl max-w-3xl mx-auto"
          >
            A journey of faith, love, and God's perfect timing
          </motion.p>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="relative bg-gradient-to-b from-white via-blush-50 to-white py-32 overflow-hidden">
        <FloatingHearts count={8} />

        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="font-script text-6xl md:text-7xl text-burgundy-800 mb-4">
              Our Journey Together
            </h2>
            <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
              Every step guided by faith, every moment a blessing
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Curved Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-gold-400 via-burgundy-400 to-gold-400 transform -translate-x-1/2 hidden lg:block"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 mb-24 ${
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
                    className="w-6 h-6 bg-gold-500 rounded-full mx-auto border-4 border-white shadow-lg relative"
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
                    <div className="w-full h-80">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/50 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Gallery */}
      <div className="bg-gradient-to-b from-white via-gold-50 to-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="font-script text-6xl text-burgundy-800 mb-4">
              Our Journey in Pictures
            </h3>
            <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
              Moments captured, memories cherished, love celebrated
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="relative rounded-3xl overflow-hidden shadow-lg cursor-pointer group"
              >
                <div className="w-full h-96">
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/70 via-burgundy-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                  <i className="ri-heart-fill text-4xl text-white"></i>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Directors' Bios */}
      <div className="bg-gradient-to-b from-white via-blush-50 to-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h3 className="font-script text-6xl text-burgundy-800 mb-4">
              Meet the Directors
            </h3>
            <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
              Two hearts united in faith, serving God together
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Jacques */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-burgundy-600 to-gold-500 rounded-full blur-xl opacity-30"></div>
                <div className="relative w-64 h-64 mx-auto rounded-full border-4 border-gold-500 overflow-hidden shadow-xl">
                  <img
                    src="/media/photos/professional-portrait-of-confident-christian-4154.webp"
                    alt="Jacques Mofa"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="font-script text-5xl text-burgundy-800 mb-2">Jacques Mofa</h3>
              <p className="font-display text-2xl text-gold-600 mb-6">Co-Director</p>
              <p className="font-sans text-base text-gray-700 leading-relaxed max-w-md mx-auto mb-6">
                A devoted follower of Christ with a heart for serving others. Jacques believes in leading with love, integrity, and biblical wisdom. His passion is helping men understand their God-given role as spiritual leaders and protectors in their relationships and families.
              </p>
              <p className="font-sans text-base text-gray-700 leading-relaxed max-w-md mx-auto">
                With years of experience in ministry and counseling, Jacques brings practical wisdom and genuine compassion to every interaction. He believes that true masculinity is found in Christ-like servant leadership.
              </p>
            </motion.div>

            {/* Sweetness */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blush-500 to-gold-500 rounded-full blur-xl opacity-30"></div>
                <div className="relative w-64 h-64 mx-auto rounded-full border-4 border-blush-400 overflow-hidden shadow-xl">
                  <img
                    src="/media/photos/professional-portrait-of-elegant-christian-4266.webp"
                    alt="Kendra Netam Maeva Leslie"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="font-script text-5xl text-burgundy-800 mb-2">Kendra Netam "Sweetness"</h3>
              <p className="font-display text-2xl text-blush-600 mb-6">Co-Director</p>
              <p className="font-sans text-base text-gray-700 leading-relaxed max-w-md mx-auto mb-6">
                A woman of faith, grace, and strength. Sweetness embodies the Proverbs 31 woman, dedicated to cultivating a peaceful home and supporting her partner spiritually. Her mission is to inspire women to embrace their God-given purpose with confidence and love.
              </p>
              <p className="font-sans text-base text-gray-700 leading-relaxed max-w-md mx-auto">
                Through her gentle spirit and unwavering faith, Sweetness mentors women in discovering their unique calling. She believes that true beauty radiates from a heart devoted to Christ.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OurStoryPage;
