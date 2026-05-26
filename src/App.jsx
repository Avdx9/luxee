
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function App() {
  return (
    <div className="bg-black text-white overflow-hidden">
      <section className="hero">
        <div className="overlay"></div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="hero-content"
        >
          <p className="eyebrow">LONDON LUXURY SALON EXPERIENCE</p>

          <h1>
            BEAUTY
            <br />
            REDEFINED
          </h1>

          <p className="description">
            An immersive digital experience crafted for elite salons and premium
            beauty brands.
          </p>

          <div className="buttons">
            <button className="primary-btn">
              Book Experience
              <ArrowRight size={18} />
            </button>

            <button className="secondary-btn">Explore Story</button>
          </div>
        </motion.div>
      </section>

      <section className="story-section">
        <div className="story-image"></div>

        <div className="story-content">
          <p className="eyebrow">THE EXPERIENCE</p>

          <h2>
            More Than
            <span> A Salon.</span>
          </h2>

          <p>
            This website is engineered like a luxury fashion campaign with
            cinematic storytelling, immersive visuals, and modern interaction
            design.
          </p>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>12+</h3>
              <p>Years Excellence</p>
            </div>

            <div className="stat-card">
              <h3>5K</h3>
              <p>Elite Clients</p>
            </div>
          </div>
        </div>
      </section>

      <section className="parallax-section">
        <div className="parallax-overlay"></div>

        <div className="parallax-content">
          <h2>
            CINEMATIC
            <br />
            STORYTELLING
          </h2>

          <p>
            Scroll-triggered luxury interactions with depth, atmosphere and
            emotional branding.
          </p>
        </div>
      </section>

      <section className="services-section">
        <div className="section-heading">
          <p className="eyebrow">SERVICES</p>

          <h2>Luxury Experiences</h2>
        </div>

        <div className="services-grid">
          {[
            {
              title: 'Signature Hair Design',
              img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop',
            },
            {
              title: 'Luxury Skin Therapy',
              img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
            },
            {
              title: 'Bridal Transformation',
              img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1974&auto=format&fit=crop',
            },
          ].map((service, index) => (
            <div className="service-card" key={index}>
              <img src={service.img} alt="" />

              <div className="service-overlay">
                <h3>{service.title}</h3>
                <button>Discover</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
