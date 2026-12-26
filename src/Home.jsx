
import React, { useState } from "react";
import { Link } from "react-router-dom";

const courses = [
  {
    name: "B.Sc. Computer Science",
    duration: "3 Years",
    icon: "💻",
    description: "Explore programming, software development and modern technology."
  },
  {
    name: "BCA",
    duration: "3 Years",
    icon: "🌐",
    description: "Build your career in computer applications and IT."
  },
  {
    name: "B.Com",
    duration: "3 Years",
    icon: "📊",
    description: "Learn commerce, finance, accounting and business."
  },
  {
    name: "M.Sc. Computer Science",
    duration: "2 Years",
    icon: "🎓",
    description: "Advance your knowledge in computer science and technology."
  }
];

const facilities = [
  ["📚", "Modern Library", "A learning space with academic books and resources."],
  ["💻", "Computer Labs", "Technology-enabled practical learning facilities."],
  ["🏫", "Smart Classrooms", "Comfortable classrooms for interactive learning."],
  ["🏆", "Sports Facilities", "Opportunities for sports and extracurricular activities."]
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85",
    fallback: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85"
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85",
    fallback: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1000&q=85"
  },
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    fallback: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1000&q=85"
  }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        .mc {
          color: #26364b;
          background: #fff;
          overflow: hidden;
        }

        .mc a {
          text-decoration: none;
        }

        /* NAVBAR */

        .mc-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 7%;
          background: white;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 3px 15px #0000000d;
        }

        .mc-logo {
          color: #1455a4;
          font-size: 22px;
          font-weight: 800;
        }

        .mc-logo small {
          display: block;
          font-size: 10px;
          color: #64748b;
          letter-spacing: 2px;
        }

        .mc-links {
          display: flex;
          align-items: center;
          gap: 27px;
        }

        .mc-links a {
          color: #34445b;
          font-size: 14px;
          font-weight: 600;
        }

        .mc-links a:hover {
          color: #1766c2;
        }

        .mc-btn {
          display: inline-block;
          background: #1766c2;
          color: white !important;
          padding: 13px 23px;
          border-radius: 7px;
          font-weight: 700;
          transition: .25s;
          border: 0;
          cursor: pointer;
        }

        .mc-btn:hover {
          background: #104b91;
          transform: translateY(-2px);
        }

        .mc-menu {
          display: none;
          background: none;
          border: 0;
          font-size: 27px;
          cursor: pointer;
        }

        /* HERO */

        .mc-hero {
          min-height: 570px;
          padding: 90px 8%;
          display: flex;
          align-items: center;
          background:
            linear-gradient(
              90deg,
              rgba(9, 43, 80, 0.48),
              rgba(9, 43, 80, 0.12)
            ),
            url("https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85")
            center/cover no-repeat;
          color: white;
        }

        .mc-hero-content {
          max-width: 700px;
        }

        .mc-tag {
          color: #b9dcff;
          font-weight: 700;
          letter-spacing: 2px;
          font-size: 13px;
        }

        .mc-hero h1 {
          font-size: 52px;
          line-height: 1.15;
          margin: 18px 0;
        }

        .mc-hero p {
          font-size: 17px;
          line-height: 1.8;
          color: #e4efff;
          max-width: 600px;
        }

        .mc-hero .mc-btn {
          margin-top: 20px;
          background: #fff;
          color: #1455a4 !important;
        }

        /* MARQUEE */

        .mc-marquee {
          background: #1455a4;
          color: white;
          padding: 13px 0;
          font-weight: 600;
        }

        /* SECTIONS */

        .mc-section {
          padding: 75px 8%;
        }

        .mc-heading {
          text-align: center;
          margin-bottom: 42px;
        }

        .mc-heading span {
          color: #1766c2;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .mc-heading h2 {
          font-size: 34px;
          color: #17385e;
          margin: 12px 0;
        }

        .mc-heading p {
          color: #718096;
          line-height: 1.7;
        }

        /* ABOUT */

        .mc-about {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 45px;
          align-items: center;
        }

        .mc-about img {
          width: 100%;
          height: 350px;
          object-fit: cover;
          border-radius: 15px;
        }

        .mc-about h2 {
          color: #17385e;
          font-size: 34px;
        }

        .mc-about p {
          color: #64748b;
          line-height: 1.9;
        }

        /* GRID */

        .mc-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .mc-card {
          border: 1px solid #e4edf7;
          border-radius: 13px;
          padding: 25px 20px;
          background: white;
          transition: .25s;
        }

        .mc-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px #164b8117;
        }

        .mc-icon {
          font-size: 34px;
        }

        .mc-card h3 {
          color: #174d86;
          font-size: 18px;
        }

        .mc-card p {
          color: #718096;
          line-height: 1.7;
          font-size: 14px;
        }

        .mc-duration {
          color: #1766c2;
          font-weight: 700;
          font-size: 13px;
        }

        /* FACILITIES */

        .mc-facilities {
          background: #f4f8fd;
        }

        /* GALLERY */

        .mc-gallery {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .mc-gallery img {
          width: 100%;
          height: 245px;
          object-fit: cover;
          border-radius: 13px;
          transition: .3s;
          background: #e4edf7;
        }

        .mc-gallery img:hover {
          transform: scale(1.03);
        }

        /* CTA */

        .mc-cta {
          background: linear-gradient(120deg, #124b88, #1974cf);
          color: white;
          text-align: center;
          padding: 65px 20px;
        }

        .mc-cta h2 {
          font-size: 34px;
          margin: 0 0 12px;
        }

        .mc-cta p {
          color: #e0efff;
          line-height: 1.7;
        }

        .mc-cta .mc-btn {
          background: white;
          color: #1455a4 !important;
          margin-top: 15px;
        }

        /* FOOTER */

        .mc-footer {
          background: #102b49;
          color: #d5e4f5;
          padding: 35px 8%;
          text-align: center;
          line-height: 1.8;
        }

        .mc-footer strong {
          color: white;
          font-size: 20px;
        }

        /* TABLET */

        @media(max-width: 950px) {
          .mc-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .mc-hero h1 {
            font-size: 43px;
          }
        }

        /* MOBILE */

        @media(max-width: 700px) {
          .mc-menu {
            display: block;
            color: #1455a4;
          }

          .mc-links {
            display: none;
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: white;
            padding: 20px 7%;
            flex-direction: column;
            align-items: stretch;
            gap: 20px;
            box-shadow: 0 10px 15px #0001;
          }

          .mc-links.open {
            display: flex;
          }

          .mc-hero {
            min-height: 500px;
            padding: 65px 7%;
          }

          .mc-hero h1 {
            font-size: 36px;
          }

          .mc-about {
            grid-template-columns: 1fr;
          }

          .mc-gallery {
            grid-template-columns: 1fr;
          }

          .mc-gallery img {
            height: 230px;
          }

          .mc-section {
            padding: 55px 7%;
          }

          .mc-heading h2 {
            font-size: 28px;
          }
        }

        /* SMALL MOBILE */

        @media(max-width: 430px) {
          .mc-grid {
            grid-template-columns: 1fr;
          }

          .mc-hero h1 {
            font-size: 31px;
          }

          .mc-logo {
            font-size: 19px;
          }

          .mc-about h2 {
            font-size: 28px;
          }
        }
      `}</style>

      <div className="mc">

        {/* NAVBAR */}

        <nav className="mc-nav">

          <Link to="/" className="mc-logo">
            MADHAV COLLEGE
            <small>LEARN • GROW • SUCCEED</small>
          </Link>

          <button
            className="mc-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`mc-links ${menuOpen ? "open" : ""}`}>

            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#courses" onClick={() => setMenuOpen(false)}>Courses</a>
            <a href="#facilities" onClick={() => setMenuOpen(false)}>Facilities</a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>

            <Link
              className="mc-btn"
              to="/admission-enquiry"
              onClick={() => setMenuOpen(false)}
            >
              Enquiry Now
            </Link>
            

          </div>
        </nav>

        {/* HERO SECTION */}

        <section className="mc-hero" id="home">

          <div className="mc-hero-content">

            <div className="mc-tag">
              WELCOME TO MADHAV COLLEGE
            </div>

            <h1>Build Your Future With Quality Education</h1>

            <p>
              Discover your potential, develop new skills and prepare for
              a successful future with Madhav College.
            </p>

            <Link className="mc-btn" to="/admission-enquiry">
              Start Your Enquiry →
            </Link>

          </div>
        </section>

        {/* MARQUEE */}

        <div className="mc-marquee">
          <marquee scrollamount="5">
            ✦ Admissions Enquiry Open ✦ Explore Our Courses ✦ Learn Today,
            Lead Tomorrow ✦ Welcome to Madhav College ✦
          </marquee>
        </div>

        {/* ABOUT */}

        <section className="mc-section" id="about">

          <div className="mc-about">

            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85"
              alt="College campus"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85";
              }}
            />

            <div>

              <div className="mc-tag">ABOUT OUR COLLEGE</div>

              <h2>Education That Creates Opportunities</h2>

              <p>
                Madhav College is committed to providing a supportive
                learning environment where students can build knowledge,
                confidence and practical skills.
              </p>

              <p>
                Our focus is on academic learning, personal development
                and preparing students for future opportunities.
              </p>

              <Link className="mc-btn" to="/admission-enquiry">
                Enquire About Admission
              </Link>

            </div>

          </div>
        </section>

        {/* COURSES */}

        <section className="mc-section" id="courses">

          <div className="mc-heading">
            <span>OUR ACADEMICS</span>
            <h2>Explore Our Courses</h2>
            <p>Choose a learning path that matches your interests and goals.</p>
          </div>

          <div className="mc-grid">

            {courses.map((course, index) => (
              <div className="mc-card" key={index}>

                <div className="mc-icon">{course.icon}</div>

                <h3>{course.name}</h3>

                <div className="mc-duration">{course.duration}</div>

                <p>{course.description}</p>

                <Link className="mc-btn" to="/admission-enquiry">
                  Enquire Now →
                </Link>

              </div>
            ))}

          </div>
        </section>

        {/* FACILITIES */}

        <section className="mc-section mc-facilities" id="facilities">

          <div className="mc-heading">
            <span>CAMPUS LIFE</span>
            <h2>Our Facilities</h2>
            <p>A welcoming environment to learn, explore and grow.</p>
          </div>

          <div className="mc-grid">

            {facilities.map((item, index) => (
              <div className="mc-card" key={index}>

                <div className="mc-icon">{item[0]}</div>

                <h3>{item[1]}</h3>

                <p>{item[2]}</p>

              </div>
            ))}

          </div>
        </section>

        {/* GALLERY */}

        <section className="mc-section" id="gallery">

          <div className="mc-heading">
            <span>OUR CAMPUS</span>
            <h2>College Gallery</h2>
            <p>Take a look at our campus and learning environment.</p>
          </div>

          <div className="mc-gallery">

            {gallery.map((image, index) => (
              <img
                key={index}
                src={image.src}
                alt={`College campus ${index + 1}`}
                loading="eager"
                onError={(e) => {
                  const img = e.currentTarget;

                  if (img.dataset.fallback !== "used") {
                    img.dataset.fallback = "used";
                    img.src = image.fallback;
                  }
                }}
              />
            ))}

          </div>
        </section>

        {/* CTA */}

        <section className="mc-cta">

          <h2>Your Journey Starts Here!</h2>

          <p>
            Take the first step towards your educational goals.
          </p>

          <Link className="mc-btn" to="/admission-enquiry">
            Apply / Enquire Now →
          </Link>

        </section>

        {/* FOOTER */}

        <footer className="mc-footer">
         <Link
              className="mc-btn"
              to="/admin-login"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          <strong>Madhav College</strong>

          <p>Learn • Grow • Succeed</p>

          <p>
            © {new Date().getFullYear()} Madhav College. All Rights Reserved.
          </p>

        </footer>

      </div>
    </>
  );
}
