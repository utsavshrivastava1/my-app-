import { useState } from "react";
import "./App.css";
import { FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";

function KeyFeatureCard({ icon, title, description }) {
  return (
    <div className="key-feature-card">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function BookCard({ img, title, date, desc, price }) {
  return (
    <div className="book-card">
      <div className="book-image">
        <img src={img} alt={title} />
      </div>
      <div className="book-info">
        <p className="book-date">Released: {date}</p>
        <h3 className="book-title">{title}</h3>
        <p className="book-desc">{desc}</p>
        <div className="book-footer">
          <span className="book-price">₹{price} INR</span>
          <button className="buy-now-btn">Buy Now</button>
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({ text, name, date, initial }) {
  return (
    <div className="testimonial-card">
      <div className="stars">★★★★★</div>
      <p className="testimonial-text">{text}</p>
      <div className="author-info">
        <div className="author-initial">{initial}</div>
        <div className="author-details">
          <p className="author-name">{name}</p>
          <p className="author-date">{date}</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [showMore, setShowMore] = useState(false);
  const [search, setSearch] = useState("");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const books = [
    {
      img: "book.jpg",
      title:
        "The Astrologer's Handbook (The Cosmic Compass: Charting Your Life Through Vedic Astrology)",
      date: "5 Sept 2025",
      desc: "A complete guide to astrology with clear explanations of charts, houses, aspects, and planets.",
      price: 199,
    },
    {
      img: "book.jpg",
      title:
        "Marriage Compatibility & Remedies: Practical Insights from Vedic Astrology",
      date: "8 Sept 2025",
      desc: "Decode marriage compatibility, resolve challenges, and apply remedies for lasting harmony.",
      price: 299,
    },
    {
      img: "book.jpg",
      title: "Star Guide To Predictive Astrology",
      date: "5 Sept 2025",
      desc: "Simplifies planetary movements and connects cosmic wisdom with everyday life.",
      price: 499,
    },
    {
      img: "book.jpg",
      title:
        "Lal Kitab and Horoscope Preparation for a Happy Improved Life",
      date: "9 Sept 2025",
      desc: "Simple astrological remedies to bring clarity, peace, and balance in daily life.",
      price: 599,
    },
  ];

  const testimonials = [
    {
      text: "It was so nice talking to you mam. All my confuses related to twin flame got clear which was in me from many months. I got clarity from you. Where else other gave me confusion and lot of questions. Without me asking u lot of questions you cleared all my doubts. I felt relaxed talking to you and gave me idea on what I need to do in just 30 minutes thanks a lot so happy I met you 😊",
      name: "Shalini",
      date: "2025-10-08",
      initial: "S",
    },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="main-container">
     
      <header className="header">
        <h1 className="logo">Prabhubhakti</h1>
        <button className="login-btn">Login</button>
      </header>

      
      <section className="content">
        <div className="left-section">
          <h2 className="title">
            Transform Your Path with <span>Astro Harsh</span>
          </h2>
          <p className="subtitle">
            Unlock the ancient wisdom of the stars. Consult with certified
            astrologers to discover clarity in Love, Business, and beyond.
          </p>

          <div className="buttons">
            <button className="quick-call">
              Quick Call <span>₹96/min</span>
            </button>
            <button className="book-now">Book Now</button>
          </div>

          <div className="stats">
            <div className="stat-box">
              <p className="stat-value">5.1M</p>
              <p className="stat-label">Followers on social media</p>
            </div>
            <div className="stat-box">
              <p className="stat-value">1.3K</p>
              <p className="stat-label">Registrations booked</p>
            </div>
            <div className="stat-box">
              <p className="stat-value">3Y</p>
              <p className="stat-label">Years of experience</p>
            </div>
          </div>
        </div>

        <div className="right-section">
          <div className="image-box">
            <img src="images.jpeg" alt="Astro Harsh" className="astro-image" />
            <div className="corner-box blue"></div>
            <div className="corner-box orange"></div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="about-us-container">
        <h2 className="section-title">About Us</h2>
        <h1 className="name-title">Astro Harsh</h1>
        <p className="boi-text">
          Hello! I’m a dedicated Vedic astrologer with over 8 years of
          experience guiding people through life’s most important moments.
          {showMore && (
            <>
              {" "}
              My spiritual journey has helped me specialize in Kundli analysis,
              matchmaking, career predictions, and personalized remedies based
              on planetary positions.
            </>
          )}
        </p>
        <button
          className="read-more-button"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Read Less" : "Read More"}
        </button>

        <div className="features-grid">
          <KeyFeatureCard
            icon="⭐"
            title="Master in Vedic Astrology"
            description="Gain accurate insights into your life's journey with ancient wisdom."
          />
          <KeyFeatureCard
            icon="💼"
            title="3 Years Experience"
            description="Trusted guidance built through years of consistent practice."
          />
        </div>
      </section>

      {/* LIBRARY SECTION */}
      <section className="library-section">
        <h2 className="library-title">Digital Library</h2>
        <p className="library-subtitle">
          Discover our collection of digital books and expand your knowledge
        </p>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search e-books by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="books-grid">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book, i) => <BookCard key={i} {...book} />)
          ) : (
            <p className="no-results">No books found.</p>
          )}
        </div>

        <div className="pagination">
          <button className="page-btn">◀️</button>
          <span>Page 1 / 2</span>
          <button className="page-btn">▶️</button>
        </div>

        <div className="appointment-box">
          <button className="appointment-btn">Book Appointment Now</button>
        </div>
      </section>

     
      <section className="testimonials-section">
        <div className="testimonials-header">
          <h2 className="testimonials-title">What Our Clients Say</h2>
          <div className="nav-buttons">
            <button className="nav-btn" onClick={handlePrev}>
              {"<"}
            </button>
            <button className="nav-btn" onClick={handleNext}>
              {">"}
            </button>
          </div>
        </div>

        <div className="testimonials-carousel">
          <div
            className="testimonials-slider"
            style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

   
      <section className="journey-section">
        <div className="journey-left">
          <h1 className="journey-title">
            Start your journey book session
          </h1>
          <p className="journey-subtext">
            Make your video more engaging with diverse dynamic text, overlays,
            widgets, layout and other animated elements. It’s a much easier way
            to create something meaningful.
          </p>

          <div className="journey-buttons">
            <button className="quick-call">
              📞 Quick Call <span>₹96/min</span>
            </button>
            <button className="book-now">📅 Book Now</button>
          </div>
        </div>

        <div className="journey-right">
          <div className="astro-bg-circle">
            <img
              src="images.jpeg"
              alt="Astro Harsh"
              className="astro-img"
            />
          </div>
        </div>
      </section>

    
      <footer className="footer-container">
        <div className="footer-content">
          
          <div className="footer-left">
            <div className="footer-logo">
              <img
                src="  "
                alt="PrabhuBhakti Logo"
              />
            </div>

            <div className="social-icons">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaYoutube /></a>
              <a href="#"><FaInstagram /></a>
            </div>

            <p className="copyright">
              © 2025 PrabhuBhakti. All rights reserved.
            </p>
          </div>

         
          <div className="footer-right">
            <h3>Quick links</h3>
            <div className="link-box">
              <a href="#">Terms & Conditions</a>
              <a href="#">Return, Refund And Cancellation</a>
              <a href="#">Disclaimer</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
