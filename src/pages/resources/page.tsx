import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

const ResourcesPage = () => {
  const [activeMovieCategory, setActiveMovieCategory] = useState('all');

  const movieCategories = [
    { id: 'all', label: 'All Movies' },
    { id: 'faith', label: 'Faith-Based Drama' },
    { id: 'romance', label: 'Clean Romance' },
    { id: 'biography', label: 'Biographies' },
    { id: 'family', label: 'Family & Growth' },
  ];

  const movies = [
    { title: 'War Room', category: 'faith', rating: '4.9/5', image: '/media/photos/movie-poster-style-prayer-war-afcb.webp' },
    { title: 'Fireproof', category: 'romance', rating: '4.8/5', image: '/media/photos/movie-poster-style-firefighter-marriage-28bc.webp' },
    { title: 'I Can Only Imagine', category: 'biography', rating: '4.9/5', image: '/media/photos/movie-poster-style-inspirational-music-bd5b.webp' },
    { title: 'Courageous', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-fatherhood-courage-bb27.webp' },
    { title: 'The Case for Christ', category: 'faith', rating: '4.8/5', image: '/media/photos/movie-poster-style-investigative-faith-3924.webp' },
    { title: 'Overcomer', category: 'family', rating: '4.8/5', image: '/media/photos/movie-poster-style-overcoming-obstacles-772a.webp' },
    { title: 'The Vow', category: 'romance', rating: '4.6/5', image: '/media/photos/movie-poster-style-romantic-commitment-185f.webp' },
    { title: 'Unbroken', category: 'biography', rating: '4.9/5', image: '/media/photos/movie-poster-style-survival-faith-86ff.webp' },
    { title: 'Facing the Giants', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-faith-sports-9d06.webp' },
    { title: 'Soul Surfer', category: 'biography', rating: '4.8/5', image: '/media/photos/movie-poster-style-surfing-faith-d212.webp' },
    { title: 'The Shack', category: 'faith', rating: '4.6/5', image: '/media/photos/movie-poster-style-spiritual-healing-1d2a.webp' },
    { title: 'Like Dandelion Dust', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-family-adoption-f6b6.webp' },
    { title: 'Heaven is for Real', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-heaven-experience-815e.webp' },
    { title: 'Miracles from Heaven', category: 'faith', rating: '4.8/5', image: '/media/photos/movie-poster-style-miracle-healing-9fae.webp' },
    { title: 'God\'s Not Dead', category: 'faith', rating: '4.6/5', image: '/media/photos/movie-poster-style-faith-defense-09c7.webp' },
    { title: 'I Still Believe', category: 'romance', rating: '4.7/5', image: '/media/photos/movie-poster-style-faith-love-3aca.webp' },
    { title: 'A Walk to Remember', category: 'romance', rating: '4.8/5', image: '/media/photos/movie-poster-style-transformative-love-8e49.webp' },
    { title: 'The Blind Side', category: 'biography', rating: '4.9/5', image: '/media/photos/movie-poster-style-adoption-family-122a.webp' },
    { title: 'Woodlawn', category: 'biography', rating: '4.7/5', image: '/media/photos/movie-poster-style-football-faith-ceb9.webp' },
    { title: 'October Baby', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-adoption-forgiveness-cf2c.webp' },
    { title: 'Mom\'s Night Out', category: 'family', rating: '4.5/5', image: '/media/photos/movie-poster-style-family-comedy-3a04.webp' },
    { title: 'Do You Believe?', category: 'faith', rating: '4.6/5', image: '/media/photos/movie-poster-style-faith-challenge-b348.webp' },
    { title: 'The Ultimate Gift', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-life-lessons-9eda.webp' },
    { title: 'Letters to God', category: 'faith', rating: '4.8/5', image: '/media/photos/movie-poster-style-prayer-letters-38ce.webp' },
    { title: 'Risen', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-resurrection-investigatio-9ea5.webp' },
    { title: 'Paul, Apostle of Christ', category: 'biography', rating: '4.8/5', image: '/media/photos/movie-poster-style-biblical-apostle-9dd8.webp' },
    { title: 'The Young Messiah', category: 'faith', rating: '4.6/5', image: '/media/photos/movie-poster-style-young-jesus-87af.webp' },
    { title: 'Ben-Hur', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-biblical-epic-94e6.webp' },
    { title: 'The Star', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-nativity-animation-8002.webp' },
    { title: 'Same Kind of Different as Me', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-friendship-transformation-b5b5.webp' },
    { title: 'Indivisible', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-military-marriage-b376.webp' },
    { title: 'Breakthrough', category: 'faith', rating: '4.8/5', image: '/media/photos/movie-poster-style-miracle-survival-5a2e.webp' },
    { title: 'I\'m Not Ashamed', category: 'biography', rating: '4.7/5', image: '/media/photos/movie-poster-style-faith-courage-ff60.webp' },
    { title: 'The Resurrection of Gavin Stone', category: 'faith', rating: '4.6/5', image: '/media/photos/movie-poster-style-redemption-comedy-e6d7.webp' },
    { title: 'All Saints', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-church-community-601e.webp' },
    { title: 'The Perfect Race', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-family-racing-96f6.webp' },
    { title: 'Run the Race', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-brothers-sports-f848.webp' },
    { title: 'Greater', category: 'biography', rating: '4.8/5', image: '/media/photos/movie-poster-style-football-player-ee2d.webp' },
    { title: 'Hoovey', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-basketball-miracle-433c.webp' },
    { title: 'Moms\' Night Out', category: 'family', rating: '4.5/5', image: '/media/photos/movie-poster-style-motherhood-comedy-e429.webp' },
    { title: 'Faith of Our Fathers', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-vietnam-war-f73a.webp' },
    { title: 'Captive', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-hostage-redemption-ee04.webp' },
    { title: 'Little Boy', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-child-faith-de6d.webp' },
    { title: 'Old Fashioned', category: 'romance', rating: '4.6/5', image: '/media/photos/movie-poster-style-traditional-courtship-b06c.webp' },
    { title: 'Beyond the Mask', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-historical-adventure-87dd.webp' },
    { title: 'Samson', category: 'faith', rating: '4.5/5', image: '/media/photos/movie-poster-style-biblical-samson-fa9c.webp' },
    { title: 'The Least of These', category: 'biography', rating: '4.7/5', image: '/media/photos/movie-poster-style-missionary-story-6fff.webp' },
    { title: 'Beautifully Broken', category: 'faith', rating: '4.6/5', image: '/media/photos/movie-poster-style-refugee-faith-3eee.webp' },
    { title: 'The Forge', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-mentorship-faith-b5ee.webp' },
    { title: 'Lifemark', category: 'family', rating: '4.8/5', image: '/media/photos/movie-poster-style-adoption-reunion-5b72.webp' },
    { title: 'Jesus Revolution', category: 'faith', rating: '4.9/5', image: '/media/photos/movie-poster-style-1970s-revival-1501.webp' },
    { title: 'American Underdog', category: 'biography', rating: '4.8/5', image: '/media/photos/movie-poster-style-nfl-quarterback-0634.webp' },
    { title: 'Show Me the Father', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-fatherhood-documentary-c8b1.webp' },
    { title: 'Father Stu', category: 'biography', rating: '4.7/5', image: '/media/photos/movie-poster-style-priest-conversion-bd20.webp' },
    { title: 'Redeeming Love', category: 'romance', rating: '4.7/5', image: '/media/photos/movie-poster-style-redemptive-love-c3a0.webp' },
    { title: 'The Chosen', category: 'faith', rating: '4.9/5', image: '/media/photos/movie-poster-style-jesus-disciples-834c.webp' },
    { title: 'Sound of Freedom', category: 'faith', rating: '4.9/5', image: '/media/photos/movie-poster-style-child-rescue-77be.webp' },
    { title: 'His Only Son', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-abraham-isaac-9c25.webp' },
    { title: 'Journey to Bethlehem', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-nativity-journey-ef09.webp' },
    { title: 'Ordinary Angels', category: 'faith', rating: '4.8/5', image: '/media/photos/movie-poster-style-community-miracle-2b6e.webp' },
    { title: 'Cabrini', category: 'biography', rating: '4.8/5', image: '/media/photos/movie-poster-style-saint-missionary-aed8.webp' },
    { title: 'The Shift', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-parallel-worlds-2519.webp' },
    { title: 'One Life', category: 'biography', rating: '4.8/5', image: '/media/photos/movie-poster-style-holocaust-rescue-b627.webp' },
    { title: 'Unsung Hero', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-family-music-5e35.webp' },
    { title: 'The Forge', category: 'family', rating: '4.8/5', image: '/media/photos/movie-poster-style-discipleship-mentoring-4e18.webp' },
    { title: 'Sight', category: 'biography', rating: '4.7/5', image: '/media/photos/movie-poster-style-doctor-mission-856b.webp' },
    { title: 'Bonhoeffer', category: 'biography', rating: '4.8/5', image: '/media/photos/movie-poster-style-theologian-resistance-4e14.webp' },
    { title: 'The Best Christmas Pageant Ever', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-christmas-play-cf53.webp' },
    { title: 'Homestead', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-survival-family-19c9.webp' },
    { title: 'The Carpenter', category: 'faith', rating: '4.6/5', image: '/media/photos/movie-poster-style-jesus-carpenter-5a18.webp' },
    { title: 'Possum Trot', category: 'family', rating: '4.7/5', image: '/media/photos/movie-poster-style-adoption-community-3b7b.webp' },
    { title: 'The Firing Squad', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-prison-conversion-6547.webp' },
    { title: 'Separated', category: 'family', rating: '4.6/5', image: '/media/photos/movie-poster-style-family-immigration-9094.webp' },
    { title: 'The Mulligan', category: 'faith', rating: '4.7/5', image: '/media/photos/movie-poster-style-second-chance-e304.webp' },
    { title: 'Surprised by Oxford', category: 'romance', rating: '4.7/5', image: '/media/photos/movie-poster-style-academic-love-f67b.webp' },
  ];

  const books = [
    { title: 'The Meaning of Marriage', author: 'Timothy Keller', cover: '/media/photos/book-cover-design-marriage-theology-8c7b.webp' },
    { title: 'Sacred Marriage', author: 'Gary Thomas', cover: '/media/photos/book-cover-design-sacred-marriage-1b09.webp' },
    { title: 'Love & Respect', author: 'Emerson Eggerichs', cover: '/media/photos/book-cover-design-love-and-3cbc.webp' },
    { title: 'The Five Love Languages', author: 'Gary Chapman', cover: '/media/photos/book-cover-design-five-love-cdb2.webp' },
    { title: 'Boundaries in Marriage', author: 'Henry Cloud', cover: '/media/photos/book-cover-design-boundaries-marriage-c0d1.webp' },
    { title: 'The Power of a Praying Wife', author: 'Stormie Omartian', cover: '/media/photos/book-cover-design-praying-wife-d2db.webp' },
    { title: 'The Power of a Praying Husband', author: 'Stormie Omartian', cover: '/media/photos/book-cover-design-praying-husband-ec43.webp' },
    { title: 'His Needs, Her Needs', author: 'Willard F. Harley Jr.', cover: '/media/photos/book-cover-design-marriage-needs-b81f.webp' },
    { title: 'The Love Dare', author: 'Stephen Kendrick', cover: '/media/photos/book-cover-design-love-dare-a55b.webp' },
    { title: 'Sheet Music', author: 'Kevin Leman', cover: '/media/photos/book-cover-design-marriage-intimacy-e2fd.webp' },
    { title: 'For Women Only', author: 'Shaunti Feldhahn', cover: '/media/photos/book-cover-design-understanding-men-01cd.webp' },
    { title: 'For Men Only', author: 'Shaunti Feldhahn', cover: '/media/photos/book-cover-design-understanding-women-b191.webp' },
    { title: 'The Excellent Wife', author: 'Martha Peace', cover: '/media/photos/book-cover-design-biblical-womanhood-8996.webp' },
    { title: 'The Exemplary Husband', author: 'Stuart Scott', cover: '/media/photos/book-cover-design-biblical-manhood-a05a.webp' },
    { title: 'When Sinners Say I Do', author: 'Dave Harvey', cover: '/media/photos/book-cover-design-grace-in-24c9.webp' },
    { title: 'The Mingling of Souls', author: 'Matt Chandler', cover: '/media/photos/book-cover-design-marriage-intimacy-bfb1.webp' },
    { title: 'Fierce Marriage', author: 'Ryan Frederick', cover: '/media/photos/book-cover-design-strong-marriage-3972.webp' },
    { title: 'The Meaning of Marriage Devotional', author: 'Timothy Keller', cover: '/media/photos/book-cover-design-marriage-devotional-0826.webp' },
    { title: 'Preparing for Marriage', author: 'Dennis Rainey', cover: '/media/photos/book-cover-design-premarital-preparation-73eb.webp' },
    { title: 'The Marriage You\'ve Always Wanted', author: 'Gary Chapman', cover: '/media/photos/book-cover-design-ideal-marriage-5d6a.webp' },
    { title: 'Devotions for a Sacred Marriage', author: 'Gary Thomas', cover: '/media/photos/book-cover-design-marriage-devotional-ed74.webp' },
    { title: 'The Good Girl\'s Guide to Great Sex', author: 'Sheila Wray Gregoire', cover: '/media/photos/book-cover-design-marriage-intimacy-5cd5.webp' },
    { title: 'Intimate Issues', author: 'Linda Dillow', cover: '/media/photos/book-cover-design-marriage-intimacy-42ae.webp' },
    { title: 'The Respect Dare', author: 'Nina Roesner', cover: '/media/photos/book-cover-design-respect-challenge-684c.webp' },
    { title: 'Choosing Marriage', author: 'Debra Fileta', cover: '/media/photos/book-cover-design-marriage-commitment-24a1.webp' },
    { title: 'The Unveiled Wife', author: 'Jennifer Smith', cover: '/media/photos/book-cover-design-marriage-transparency-6c7a.webp' },
    { title: 'Husband After God', author: 'Aaron Smith', cover: '/media/photos/book-cover-design-godly-husband-ff17.webp' },
    { title: 'Wife After God', author: 'Jennifer Smith', cover: '/media/photos/book-cover-design-godly-wife-b367.webp' },
    { title: 'The Resolution for Men', author: 'Stephen Kendrick', cover: '/media/photos/book-cover-design-biblical-manhood-f263.webp' },
    { title: 'The Resolution for Women', author: 'Priscilla Shirer', cover: '/media/photos/book-cover-design-biblical-womanhood-8bec.webp' },
    { title: 'Passion Pursuit', author: 'Linda Dillow', cover: '/media/photos/book-cover-design-marriage-passion-fd13.webp' },
    { title: 'The 5 Sex Needs of Men & Women', author: 'Gary Chapman', cover: '/media/photos/book-cover-design-marriage-intimacy-2bce.webp' },
    { title: 'Cherish', author: 'Gary Thomas', cover: '/media/photos/book-cover-design-cherishing-spouse-7ea2.webp' },
    { title: 'The Surprising Secrets of Highly Happy Marriages', author: 'Shaunti Feldhahn', cover: '/media/photos/book-cover-design-happy-marriage-648b.webp' },
    { title: 'Married Sex', author: 'Gary Thomas', cover: '/media/photos/book-cover-design-marriage-intimacy-c8a7.webp' },
    { title: 'The Naked Marriage', author: 'Dave Willis', cover: '/media/photos/book-cover-design-marriage-transparency-3443.webp' },
    { title: 'Vertical Marriage', author: 'Dave Willis', cover: '/media/photos/book-cover-design-god-centered-dc4e.webp' },
    { title: 'The 4 Seasons of Marriage', author: 'Gary Chapman', cover: '/media/photos/book-cover-design-marriage-seasons-a6a0.webp' },
    { title: 'Staying in Love', author: 'Andy Stanley', cover: '/media/photos/book-cover-design-lasting-love-4430.webp' },
    { title: 'The DNA of Relationships', author: 'Gary Smalley', cover: '/media/photos/book-cover-design-relationship-patterns-9e97.webp' },
    { title: 'Saving Your Marriage Before It Starts', author: 'Les Parrott', cover: '/media/photos/book-cover-design-premarital-preparation-c423.webp' },
    { title: 'The Seven Principles for Making Marriage Work', author: 'John Gottman', cover: '/media/photos/book-cover-design-marriage-principles-1a3c.webp' },
    { title: 'Hold Me Tight', author: 'Sue Johnson', cover: '/media/photos/book-cover-design-emotional-connection-6929.webp' },
    { title: 'The Relationship Cure', author: 'John Gottman', cover: '/media/photos/book-cover-design-relationship-repair-8992.webp' },
    { title: 'Boundaries in Dating', author: 'Henry Cloud', cover: '/media/photos/book-cover-design-dating-boundaries-d194.webp' },
    { title: 'The Wait', author: 'DeVon Franklin', cover: '/media/photos/book-cover-design-waiting-for-e55b.webp' },
    { title: 'Not Yet Married', author: 'Marshall Segal', cover: '/media/photos/book-cover-design-singleness-purpose-833f.webp' },
    { title: 'The Sacred Search', author: 'Gary Thomas', cover: '/media/photos/book-cover-design-finding-spouse-1cd5.webp' },
    { title: 'Real Marriage', author: 'Mark Driscoll', cover: '/media/photos/book-cover-design-honest-marriage-4f06.webp' },
    { title: 'The Art of Marriage', author: 'Dennis Rainey', cover: '/media/photos/book-cover-design-marriage-mastery-02f1.webp' },
  ];

  const filteredMovies = activeMovieCategory === 'all' 
    ? movies 
    : movies.filter(movie => movie.category === activeMovieCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/media/photos/cozy-home-library-with-books-9c7f.webp"
            alt="Resources"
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
            Resources & Community
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Inspirational media and community connections to support your faith journey
          </motion.p>
        </div>
      </div>

      {/* WhatsApp Group CTA */}
      <div className="bg-gradient-to-b from-white via-gold-50 to-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-32"
          >
            <div className="relative bg-gradient-to-br from-burgundy-700 via-burgundy-600 to-gold-600 rounded-[3rem] p-16 overflow-hidden shadow-2xl">
              <motion.div
                className="absolute inset-0"
                animate={{
                  background: [
                    'linear-gradient(135deg, #862941 0%, #9f2e48 50%, #f1a513 100%)',
                    'linear-gradient(135deg, #9f2e48 0%, #f1a513 50%, #862941 100%)',
                    'linear-gradient(135deg, #862941 0%, #9f2e48 50%, #f1a513 100%)',
                  ],
                }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <div className="relative text-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block mb-8"
                >
                  <i className="ri-whatsapp-line text-8xl text-white"></i>
                </motion.div>
                <h2 className="font-script text-6xl text-white mb-6">
                  Join Our Community
                </h2>
                <p className="font-sans text-xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
                  Connect with like-minded believers, share your journey, and grow together in faith. Join the Better Together WhatsApp group today and become part of a supportive community dedicated to building Christ-centered relationships!
                </p>
                <a
                  href="https://chat.whatsapp.com/DO6BBQwuATv8uJfk5j0nKh?mode=hqrc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-12 py-6 bg-white text-burgundy-800 font-sans font-bold text-xl rounded-full hover:bg-gold-100 transition-all hover:scale-105 shadow-2xl cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-whatsapp-fill text-3xl"></i>
                  Join WhatsApp Group
                </a>
              </div>
            </div>
          </motion.div>

          {/* Movies Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-32"
          >
            <div className="text-center mb-16">
              <h3 className="font-display text-5xl text-burgundy-800 mb-4">
                Inspirational Movies
              </h3>
              <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
                75+ faith-based films to inspire, encourage, and strengthen your walk with God
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
            </div>
            
            {/* Movie Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {movieCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveMovieCategory(category.id)}
                  className={`px-8 py-4 rounded-full font-sans font-medium transition-all cursor-pointer whitespace-nowrap ${
                    activeMovieCategory === category.id
                      ? 'bg-gold-500 text-burgundy-900 shadow-xl scale-105'
                      : 'bg-white text-burgundy-700 border-2 border-gold-500 hover:bg-gold-50'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* Movies Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {filteredMovies.map((movie, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.02 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/90 via-burgundy-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                      <div className="text-center px-3">
                        <p className="font-display text-base font-semibold text-white mb-2">
                          {movie.title}
                        </p>
                        <div className="flex items-center justify-center gap-1 text-gold-400">
                          <i className="ri-star-fill"></i>
                          <span className="font-sans text-sm text-white">{movie.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Books Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-16">
              <h3 className="font-display text-5xl text-burgundy-800 mb-4">
                Recommended Reading
              </h3>
              <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
                50+ books on marriage, relationships, and spiritual growth to deepen your faith
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {books.map((book, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.02 }}
                  whileHover={{ y: -15, rotateY: 5 }}
                  className="cursor-pointer group"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                      <p className="font-sans text-xs text-white text-center">
                        {book.author}
                      </p>
                    </div>
                  </div>
                  <p className="font-display text-sm font-semibold text-burgundy-800 mt-3 text-center">
                    {book.title}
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

export default ResourcesPage;
