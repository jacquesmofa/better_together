import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

const GrowthPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Articles' },
    { id: 'relationship', label: 'Relationship Tips' },
    { id: 'marriage', label: 'Marriage Success' },
    { id: 'singles', label: 'Singles Preparation' },
    { id: 'counseling', label: 'Godly Counseling' },
  ];

  const articles = [
    {
      category: 'relationship',
      title: 'The Art of Godly Communication',
      excerpt: 'Learn how to communicate with love, respect, and understanding in your relationship. Discover biblical principles that transform conversations into opportunities for deeper connection and spiritual growth.',
      image: '/media/photos/christian-couple-having-meaningful-conversat-9dbf.webp',
      tag: 'Communication',
    },
    {
      category: 'relationship',
      title: 'Conflict Resolution God\'s Way',
      excerpt: 'Every relationship faces challenges. Discover how to navigate disagreements with grace, forgiveness, and biblical wisdom that strengthens rather than divides. Learn practical steps for healthy conflict resolution.',
      image: '/media/photos/couple-reconciling-after-disagreement-holdin-4797.webp',
      tag: 'Conflict',
    },
    {
      category: 'relationship',
      title: 'Prioritizing Your Partner',
      excerpt: 'In our busy lives, learn how to make your relationship a priority. Practical tips for showing love, appreciation, and keeping Christ at the center of your partnership through intentional actions.',
      image: '/media/photos/romantic-couple-quality-time-together-98b6.webp',
      tag: 'Priority',
    },
    {
      category: 'relationship',
      title: 'Building Trust Together',
      excerpt: 'Trust is the foundation of every strong relationship. Explore biblical principles for building and maintaining trust, creating a safe space where love can flourish and grow deeper.',
      image: '/media/photos/couple-embracing-in-forgiveness-emotional-3cc7.webp',
      tag: 'Trust',
    },
    {
      category: 'relationship',
      title: 'Love Languages in Action',
      excerpt: 'Understanding how your partner receives love transforms your relationship. Learn to speak their love language fluently and watch your connection deepen in beautiful ways.',
      image: '/media/photos/couple-relaxing-at-home-reading-2444.webp',
      tag: 'Love',
    },
    {
      category: 'relationship',
      title: 'Quality Time That Matters',
      excerpt: 'It\'s not about quantity but quality. Discover how to create meaningful moments together that strengthen your bond and honor God in your relationship.',
      image: '/media/photos/romantic-couple-quality-time-together-98b6.webp',
      tag: 'Time',
    },
    {
      category: 'marriage',
      title: 'Covenant vs Contract Marriage',
      excerpt: 'Understanding the sacred difference between a covenant and a contract. Explore how viewing marriage as a covenant transforms your commitment and honors God in profound ways.',
      image: '/media/photos/wedding-rings-on-open-bible-16d6.webp',
      tag: 'Covenant',
    },
    {
      category: 'marriage',
      title: 'Financial Unity in Marriage',
      excerpt: 'Money matters can make or break a marriage. Learn biblical principles for managing finances together, building trust, and achieving financial peace as one unified team.',
      image: '/media/photos/couple-planning-finances-together-reviewing-2702.webp',
      tag: 'Finances',
    },
    {
      category: 'marriage',
      title: 'The Power of Forgiveness',
      excerpt: 'Forgiveness is the foundation of lasting love. Discover how to forgive deeply, heal wounds, and build a marriage that reflects Christ\'s unconditional love and grace.',
      image: '/media/photos/couple-embracing-in-forgiveness-emotional-3cc7.webp',
      tag: 'Forgiveness',
    },
    {
      category: 'marriage',
      title: 'Keeping Romance Alive',
      excerpt: 'Romance doesn\'t end at the altar. Learn creative ways to keep the spark alive, nurture intimacy, and continue dating your spouse throughout your marriage journey.',
      image: '/media/photos/couple-enjoying-outdoor-picnic-beautiful-b248.webp',
      tag: 'Romance',
    },
    {
      category: 'marriage',
      title: 'Praying Together as Couples',
      excerpt: 'Couples who pray together stay together. Discover the transformative power of shared prayer and how it deepens your spiritual and emotional connection.',
      image: '/media/photos/couple-worship-prayer-session-together-d5d3.webp',
      tag: 'Prayer',
    },
    {
      category: 'marriage',
      title: 'Navigating Life Transitions',
      excerpt: 'From new jobs to new babies, life brings constant change. Learn how to navigate major transitions together while keeping your marriage strong and Christ-centered.',
      image: '/media/photos/couple-working-together-on-laptop-0986.webp',
      tag: 'Transitions',
    },
    {
      category: 'singles',
      title: 'Healing from Past Hurts',
      excerpt: 'Before entering a new relationship, it\'s essential to heal. Learn how God can restore your heart and prepare you for the love He has planned for you through His grace.',
      image: '/media/photos/person-in-peaceful-prayer-and-44de.webp',
      tag: 'Healing',
    },
    {
      category: 'singles',
      title: 'Contentment in Singleness',
      excerpt: 'Being single is not a waiting period but a season of growth. Discover how to find joy, purpose, and fulfillment in Christ while trusting His perfect timing for your life.',
      image: '/media/photos/joyful-single-person-enjoying-peaceful-f69c.webp',
      tag: 'Contentment',
    },
    {
      category: 'singles',
      title: 'Praying for Your Future Spouse',
      excerpt: 'Start your relationship with prayer. Learn how to pray specifically for your future spouse and prepare your heart for the covenant God is preparing for you.',
      image: '/media/photos/person-praying-with-hands-folded-80c2.webp',
      tag: 'Prayer',
    },
    {
      category: 'singles',
      title: 'Building Your Identity in Christ',
      excerpt: 'Your identity isn\'t found in a relationship but in Christ alone. Discover who you are in Him and build a foundation that will strengthen your future relationships.',
      image: '/media/photos/diverse-group-of-couples-in-ee44.webp',
      tag: 'Identity',
    },
    {
      category: 'singles',
      title: 'Guarding Your Heart',
      excerpt: 'Learn biblical wisdom for protecting your heart while remaining open to love. Discover the balance between wisdom and vulnerability in relationships.',
      image: '/media/photos/joyful-single-person-enjoying-peaceful-f69c.webp',
      tag: 'Wisdom',
    },
    {
      category: 'singles',
      title: 'Preparing for Marriage',
      excerpt: 'Use your single season to prepare for marriage. Practical steps to become the person God wants you to be before entering into covenant relationship.',
      image: '/media/photos/person-praying-with-hands-folded-80c2.webp',
      tag: 'Preparation',
    },
    {
      category: 'counseling',
      title: 'When to Seek Godly Counseling',
      excerpt: 'There\'s strength in seeking help. Understand when and how to seek professional or pastoral counseling to strengthen your relationship and honor God through wise guidance.',
      image: '/media/photos/couple-meeting-with-counselor-supportive-6693.webp',
      tag: 'Counseling',
    },
    {
      category: 'counseling',
      title: 'Finding the Right Counselor',
      excerpt: 'Not all counseling is created equal. Learn how to find a counselor who aligns with your faith values and can provide biblical guidance for your relationship.',
      image: '/media/photos/couple-meeting-with-counselor-supportive-6693.webp',
      tag: 'Guidance',
    },
  ];

  const quotes = [
    {
      text: "A successful marriage requires falling in love many times, always with the same person.",
      author: "Mignon McLaughlin",
    },
    {
      text: "The goal in marriage is not to think alike, but to think together.",
      author: "Robert C. Dodds",
    },
    {
      text: "Marriage is not a noun; it's a verb. It isn't something you get. It's something you do.",
      author: "Barbara De Angelis",
    },
    {
      text: "A great marriage is not when the 'perfect couple' comes together. It is when an imperfect couple learns to enjoy their differences.",
      author: "Dave Meurer",
    },
    {
      text: "The greatest marriages are built on teamwork, mutual respect, a healthy dose of admiration, and a never-ending portion of love and grace.",
      author: "Fawn Weaver",
    },
    {
      text: "In marriage, being the right person is as important as finding the right person.",
      author: "Wilbert Donald Gough",
    },
  ];

  const filteredArticles = activeCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/media/photos/couple-relaxing-at-home-reading-2444.webp"
            alt="Growth"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-7xl md:text-8xl mb-6"
          >
            Growth & Guidance
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Practical biblical advice for building strong, Christ-centered relationships
          </motion.p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-gradient-to-b from-white via-blush-50 to-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-script text-6xl text-burgundy-800 mb-4">
              Explore Our Resources
            </h2>
            <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
              Choose a category to find guidance for your specific journey
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-20"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-8 py-4 rounded-full font-sans font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'bg-burgundy-700 text-white shadow-xl scale-105'
                    : 'bg-white text-burgundy-700 border-2 border-burgundy-700 hover:bg-burgundy-50'
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {filteredArticles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-gold-500 text-burgundy-900 font-sans text-xs font-semibold rounded-full">
                      {article.tag}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-burgundy-800 mb-3 group-hover:text-burgundy-900">
                    {article.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-600 leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-burgundy-700 group-hover:text-gold-600 transition-colors">
                    Read More
                    <i className="ri-arrow-right-line group-hover:translate-x-2 transition-transform"></i>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Inspirational Quotes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="font-script text-5xl text-burgundy-800 text-center mb-12">
              Words of Wisdom
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quotes.map((quote, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blush-50 to-gold-50 rounded-3xl p-8 border-2 border-burgundy-200 relative overflow-hidden"
                >
                  <div className="absolute top-4 left-4 text-6xl text-burgundy-200 opacity-30">
                    <i className="ri-double-quotes-l"></i>
                  </div>
                  <p className="font-serif text-lg text-gray-800 leading-relaxed mb-4 relative z-10">
                    {quote.text}
                  </p>
                  <p className="font-sans text-sm text-burgundy-700 font-semibold relative z-10">
                    — {quote.author}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default GrowthPage;
