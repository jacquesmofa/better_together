
import { useState } from 'react';
import { motion } from 'framer-motion';

const Growth = () => {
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
      excerpt: 'Learn how to communicate with love, respect, and understanding in your relationship. Discover biblical principles that transform conversations into opportunities for deeper connection.',
      image: '/media/photos/christian-couple-having-meaningful-conversat-9dbf.webp',
      tag: 'Communication',
    },
    {
      category: 'relationship',
      title: 'Conflict Resolution God\'s Way',
      excerpt: 'Every relationship faces challenges. Discover how to navigate disagreements with grace, forgiveness, and biblical wisdom that strengthens rather than divides.',
      image: '/media/photos/couple-reconciling-after-disagreement-holdin-4797.webp',
      tag: 'Conflict',
    },
    {
      category: 'relationship',
      title: 'Prioritizing Your Partner',
      excerpt: 'In our busy lives, learn how to make your relationship a priority. Practical tips for showing love, appreciation, and keeping Christ at the center of your partnership.',
      image: '/media/photos/romantic-couple-quality-time-together-98b6.webp',
      tag: 'Priority',
    },
    {
      category: 'marriage',
      title: 'Covenant vs Contract Marriage',
      excerpt: 'Understanding the sacred difference between a covenant and a contract. Explore how viewing marriage as a covenant transforms your commitment and honors God.',
      image: '/media/photos/wedding-rings-on-open-bible-16d6.webp',
      tag: 'Covenant',
    },
    {
      category: 'marriage',
      title: 'Financial Unity in Marriage',
      excerpt: 'Money matters can make or break a marriage. Learn biblical principles for managing finances together, building trust, and achieving financial peace as one.',
      image: '/media/photos/couple-planning-finances-together-reviewing-2702.webp',
      tag: 'Finances',
    },
    {
      category: 'marriage',
      title: 'The Power of Forgiveness',
      excerpt: 'Forgiveness is the foundation of lasting love. Discover how to forgive deeply, heal wounds, and build a marriage that reflects Christ\'s unconditional love.',
      image: '/media/photos/couple-embracing-in-forgiveness-emotional-3cc7.webp',
      tag: 'Forgiveness',
    },
    {
      category: 'singles',
      title: 'Healing from Past Hurts',
      excerpt: 'Before entering a new relationship, it\'s essential to heal. Learn how God can restore your heart and prepare you for the love He has planned for you.',
      image: '/media/photos/person-in-peaceful-prayer-and-44de.webp',
      tag: 'Healing',
    },
    {
      category: 'singles',
      title: 'Contentment in Singleness',
      excerpt: 'Being single is not a waiting period but a season of growth. Discover how to find joy, purpose, and fulfillment in Christ while trusting His timing.',
      image: '/media/photos/joyful-single-person-enjoying-peaceful-f69c.webp',
      tag: 'Contentment',
    },
    {
      category: 'singles',
      title: 'Praying for Your Future Spouse',
      excerpt: 'Start your relationship with prayer. Learn how to pray specifically for your future spouse and prepare your heart for the covenant God is preparing.',
      image: '/media/photos/person-praying-with-hands-folded-80c2.webp',
      tag: 'Prayer',
    },
    {
      category: 'counseling',
      title: 'When to Seek Godly Counseling',
      excerpt: 'There\'s strength in seeking help. Understand when and how to seek professional or pastoral counseling to strengthen your relationship and honor God.',
      image: '/media/photos/couple-meeting-with-counselor-supportive-6693.webp',
      tag: 'Counseling',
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
  ];

  const filteredArticles = activeCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  return (
    <div className="bg-gradient-to-b from-white via-blush-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl text-burgundy-800 mb-4">
            Growth & Guidance
          </h2>
          <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
            Practical biblical advice for building strong, Christ-centered relationships
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-sans font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === category.id
                  ? 'bg-burgundy-700 text-white shadow-lg scale-105'
                  : 'bg-white text-burgundy-700 border-2 border-burgundy-700 hover:bg-burgundy-50'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
            >
              <div className="relative h-56 overflow-hidden">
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
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {quotes.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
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
        </motion.div>
      </div>
    </div>
  );
};

export default Growth;
