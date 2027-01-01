
import React, { useState } from "react";
import { Link } from "react-router-dom";
import companyLogo from "./assets/Company-logo.jpeg";
const courses = [
  {
    icon: "💻",
    name: "B.Sc. Computer Science",
    duration: "3 Years",
    fee: "₹18,000",
    description: "Build knowledge in programming, computing and software development.",
  },
  {
    icon: "🖥️",
    name: "BCA",
    duration: "3 Years",
    fee: "₹22,000",
    description: "Explore computer applications, web technologies and IT skills.",
  },
  {
    icon: "📊",
    name: "B.Com",
    duration: "3 Years",
    fee: "₹14,000",
    description: "Learn about commerce, accounting, finance and business.",
  },
  {
    icon: "🎓",
    name: "M.Sc. Computer Science",
    duration: "2 Years",
    fee: "₹25,000",
    description: "Develop advanced knowledge of computer science and technology.",
  },
];

const facilities = [
  {
    icon: "📚",
    title: "Library",
    description: "Academic reading and study resources for students.",
  },
  {
    icon: "💻",
    title: "Computer Labs",
    description: "Technology-oriented learning and practical experience.",
  },
  {
    icon: "🏫",
    title: "Classrooms",
    description: "A supportive environment for classroom learning.",
  },
  {
    icon: "🏆",
    title: "Sports & Activities",
    description: "Opportunities to participate and explore interests.",
  },
];

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85",
    title: "Campus Environment",
  },
  {
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1000&q=85",
    title: "Library & Learning",
  },
  {
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
    title: "Technology & Innovation",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85",
    title: "Student Activities",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    title: "Academic Achievements",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85",
    title: "College Life",
  },
];

const notices = [
  {
    category: "ADMISSIONS",
    icon: "🎓",
    title: "Admission Information",
    description:
      "Contact the college for the latest course availability and admission process.",
  },
  {
    category: "ACADEMICS",
    icon: "📖",
    title: "Academic Updates",
    description:
      "Stay connected with the college office for academic schedules and information.",
  },
  {
    category: "ANNOUNCEMENT",
    icon: "📢",
    title: "College Notices",
    description:
      "Important college announcements and student updates will be shared here.",
  },
];

const navigation = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Academics", "#academics"],
  ["Admissions", "/admission-enquiry"],
  ["Fee Structure", "#fees"],
  ["Facilities", "#facilities"],
  ["Gallery", "#gallery"],
  ["News & Notices", "#news"],
  ["Contact Us", "#contact"],
];

function Heading({ eyebrow, title, description }) {
  return (
    <div className="msc-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85";
  };

  return (
    <div className="msc-home">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

        .msc-home {
          --navy: #102c50;
          --blue: #1769d2;
          --sky: #36a0ed;
          --light: #f2f7fd;
          --ink: #1b304d;
          --muted: #687b94;
          --line: #e2eaf4;
          color: var(--ink);
          background: #fff;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .msc-home * { box-sizing: border-box; }
        .msc-home a { text-decoration: none; }
        .msc-home button { font: inherit; }

        .msc-home .topbar {
          background: #0b2342;
          color: #e0edfc;
          padding: 10px 6%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          font-size: 12px;
        }

        .msc-home .topbar strong { color: white; }

        .msc-home .topbar-info {
          display: flex;
          gap: 22px;
          flex-wrap: wrap;
        }

        .msc-home .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          min-height: 82px;
          padding: 12px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: #fff;
          box-shadow: 0 5px 25px #102c5010;
        }

        .msc-home .brand {
          display: flex;
          align-items: center;
          gap: 11px;
          color: var(--navy);
          flex-shrink: 0;
        }

        .msc-home .brand-logo {
          width: 49px;
          height: 49px;
          border-radius: 13px;
          background: linear-gradient(135deg,#10539c,#38a0ed);
          color: white;
          display: grid;
          place-items: center;
          font: 800 25px Manrope;
          box-shadow: 0 6px 16px #1769d233;
        }

        .msc-home .brand-text {
          font: 800 15px Manrope;
          line-height: 1.3;
        }

        .msc-home .brand-text small {
          display: block;
          color: #75869d;
          font: 700 9px 'DM Sans';
          letter-spacing: 1.7px;
          margin-top: 4px;
        }

        .msc-home .nav-links {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 17px;
        }

        .msc-home .nav-links > a {
          color: #40516b;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
          transition: .2s;
        }

        .msc-home .nav-links > a:hover { color: var(--blue); }

        .msc-home .nav-links .nav-button {
          background: var(--blue);
          color: #fff;
          padding: 12px 16px;
          border-radius: 7px;
        }

        .msc-home .menu-button {
          display: none;
          width: 43px;
          height: 42px;
          background: #f0f6fd;
          border: 1px solid var(--line);
          border-radius: 9px;
          color: var(--navy);
          font-size: 24px;
          cursor: pointer;
        }

        .msc-home .hero {
          min-height: 620px;
          position: relative;
          display: flex;
          align-items: center;
          padding: 75px 8%;
          color: #fff;
          background:
            linear-gradient(
              90deg,
              rgba(5,25,51,.62),
              rgba(8,43,81,.38),
              rgba(8,43,81,.12)
            ),
            url("https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=90")
            center/cover no-repeat;
        }

        .msc-home .hero-content {
          max-width: 750px;
          position: relative;
          z-index: 2;
        }

        .msc-home .hero-label {
          display: inline-block;
          padding: 9px 15px;
          border: 1px solid #ffffff55;
          background: #ffffff15;
          border-radius: 30px;
          color: #d7eaff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .msc-home .hero h1 {
          font: 800 clamp(38px,5.4vw,69px)/1.13 Manrope;
          letter-spacing: -2px;
          margin: 25px 0 18px;
        }

        .msc-home .hero h1 span { color: #82c9ff; }

        .msc-home .hero p {
          color: #e0ecf9;
          font-size: 15px;
          line-height: 1.9;
          max-width: 590px;
        }

        .msc-home .hero-buttons {
          display: flex;
          gap: 13px;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        .msc-home .primary-btn,
        .msc-home .secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 14px 21px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 800;
          transition: .25s;
        }

        .msc-home .primary-btn {
          background: var(--blue);
          color: #fff;
          box-shadow: 0 8px 20px #1769d230;
        }

        .msc-home .primary-btn:hover {
          background: #0d55b4;
          transform: translateY(-3px);
        }

        .msc-home .hero .primary-btn {
          background: #fff;
          color: #125da9;
        }

        .msc-home .secondary-btn {
          border: 1px solid #ffffff85;
          color: #fff;
          background: #ffffff12;
        }

        .msc-home .secondary-btn:hover { background: #ffffff25; }

        .msc-home .hero-points {
          display: flex;
          flex-wrap: wrap;
          gap: 23px;
          margin-top: 38px;
          color: #dcecff;
          font-size: 12px;
          font-weight: 600;
        }

        .msc-home .hero-points span::before {
          content: "✓";
          color: #83caff;
          font-weight: 900;
          margin-right: 7px;
        }

        .msc-home .ticker {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 12px 6%;
          background: var(--blue);
          color: white;
          font-size: 12px;
          font-weight: 700;
        }

        .msc-home .ticker-label {
          flex-shrink: 0;
          color: var(--navy);
          background: #fff;
          border-radius: 5px;
          padding: 7px 11px;
          font-size: 10px;
          letter-spacing: 1px;
        }

        .msc-home .ticker marquee { flex: 1; min-width: 0; }

        .msc-home .section { padding: 85px 7%; }

        .msc-home .msc-heading {
          max-width: 740px;
          text-align: center;
          margin: 0 auto 45px;
        }

        .msc-home .msc-heading > span {
          color: var(--blue);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .msc-home .msc-heading h2 {
          color: var(--navy);
          font: 800 clamp(28px,3.3vw,41px)/1.2 Manrope;
          letter-spacing: -1px;
          margin: 12px 0;
        }

        .msc-home .msc-heading p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .msc-home .about-grid {
          max-width: 1180px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 60px;
        }

        .msc-home .about-image {
          height: 440px;
          width: 100%;
          object-fit: cover;
          border-radius: 18px;
          box-shadow: 0 20px 45px #163d681e;
        }

        .msc-home .about-content > span {
          color: var(--blue);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .msc-home .about-content h2 {
          font: 800 clamp(29px,3.2vw,40px)/1.2 Manrope;
          color: var(--navy);
          margin: 14px 0 18px;
        }

        .msc-home .about-content p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .msc-home .check-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin: 25px 0;
        }

        .msc-home .check-grid div {
          font-size: 13px;
          font-weight: 700;
          color: #405570;
        }

        .msc-home .check-grid span {
          color: var(--blue);
          margin-right: 7px;
        }

        .msc-home .highlight-strip {
          background: var(--light);
          padding: 0 7% 65px;
        }

        .msc-home .highlight-grid {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4,1fr);
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 14px;
          box-shadow: 0 12px 35px #123d6810;
          overflow: hidden;
        }

        .msc-home .highlight {
          padding: 28px 15px;
          text-align: center;
          border-right: 1px solid var(--line);
        }

        .msc-home .highlight:last-child { border: 0; }

        .msc-home .highlight strong {
          display: block;
          font: 800 28px Manrope;
          color: var(--blue);
        }

        .msc-home .highlight span {
          display: block;
          color: var(--muted);
          font-size: 12px;
          font-weight: 700;
          margin-top: 7px;
        }

        .msc-home .academic-section,
        .msc-home .gallery-section { background: var(--light); }

        .msc-home .course-grid,
        .msc-home .facility-grid {
          max-width: 1180px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 18px;
        }

        .msc-home .course-card {
          background: white;
          padding: 26px 22px;
          border: 1px solid var(--line);
          border-radius: 13px;
          transition: .25s;
          position: relative;
          overflow: hidden;
        }

        .msc-home .course-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px #123d6816;
          border-color: #c2dafa;
        }

        .msc-home .course-icon {
          width: 54px;
          height: 54px;
          border-radius: 13px;
          background: #e8f3ff;
          display: grid;
          place-items: center;
          font-size: 26px;
          margin-bottom: 20px;
        }

        .msc-home .course-card h3 {
          font: 800 16px Manrope;
          color: var(--navy);
          margin: 0 0 8px;
        }

        .msc-home .duration {
          color: var(--blue);
          font-size: 11px;
          font-weight: 800;
        }

        .msc-home .course-card p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
          min-height: 65px;
        }

        .msc-home .course-link {
          color: var(--blue);
          font-size: 12px;
          font-weight: 800;
        }

        .msc-home .principal-section {
          padding: 75px 7%;
          background: linear-gradient(120deg,#102b50,#1766ae);
          color: white;
        }

        .msc-home .principal-inner {
          max-width: 1050px;
          margin: auto;
          display: grid;
          grid-template-columns: 125px 1fr;
          gap: 30px;
          align-items: center;
        }

        .msc-home .principal-icon {
          width: 115px;
          height: 115px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #d8ecff;
          color: #135b9f;
          font: 800 42px Manrope;
          border: 5px solid #ffffff45;
        }

        .msc-home .principal-inner small {
          color: #a6d8ff;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .msc-home .principal-inner h2 {
          font: 800 29px Manrope;
          margin: 12px 0;
        }

        .msc-home .principal-inner p {
          color: #dceaff;
          font-size: 14px;
          line-height: 1.9;
        }

        .msc-home .facility-card {
          padding: 26px 22px;
          background: white;
          border: 1px solid var(--line);
          border-radius: 13px;
          transition: .25s;
        }

        .msc-home .facility-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 30px #123d6814;
        }

        .msc-home .facility-icon {
          width: 52px;
          height: 52px;
          border-radius: 13px;
          background: #e8f3ff;
          display: grid;
          place-items: center;
          font-size: 25px;
          margin-bottom: 18px;
        }

        .msc-home .facility-card h3 {
          color: var(--navy);
          font: 800 16px Manrope;
          margin: 0;
        }

        .msc-home .facility-card p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
        }

        .msc-home .fee-box {
          max-width: 1000px;
          margin: auto;
          border: 1px solid var(--line);
          border-radius: 13px;
          overflow-x: auto;
          box-shadow: 0 12px 30px #123d680d;
        }

        .msc-home .fee-table {
          width: 100%;
          min-width: 480px;
          border-collapse: collapse;
          background: #fff;
        }

        .msc-home .fee-table th {
          background: #123c6b;
          color: #fff;
          text-align: left;
          padding: 17px;
          font-size: 13px;
        }

        .msc-home .fee-table td {
          padding: 17px;
          border-bottom: 1px solid var(--line);
          color: #50647e;
          font-size: 13px;
        }

        .msc-home .fee-table tr:last-child td { border: 0; }

        .msc-home .fee-note {
          max-width: 1000px;
          margin: 16px auto 0;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.7;
        }

        .msc-home .info-grid {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
        }

        .msc-home .info-card {
          padding: 25px;
          border: 1px solid var(--line);
          border-radius: 13px;
          background: white;
          transition: .2s;
        }

        .msc-home .info-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px #123d6810;
        }

        .msc-home .info-card .info-icon { font-size: 25px; }

        .msc-home .info-card h3 {
          color: var(--navy);
          font: 800 16px Manrope;
          margin: 12px 0 8px;
        }

        .msc-home .info-card p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
        }

        .msc-home .gallery-grid {
          max-width: 1180px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 17px;
        }

        .msc-home .gallery-card {
          height: 235px;
          position: relative;
          overflow: hidden;
          border-radius: 13px;
          background: #dceafa;
        }

        .msc-home .gallery-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: .4s;
        }

        .msc-home .gallery-card:hover img { transform: scale(1.07); }

        .msc-home .gallery-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 25px 17px 17px;
          color: white;
          font: 800 15px Manrope;
          background: linear-gradient(transparent,#071f3be8);
        }

        .msc-home .news-grid {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
        }

        .msc-home .news-card {
          padding: 25px;
          border: 1px solid var(--line);
          border-radius: 13px;
          background: white;
          transition: .2s;
        }

        .msc-home .news-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 30px #123d6810;
        }

        .msc-home .news-category {
          display: inline-block;
          padding: 7px 10px;
          border-radius: 5px;
          background: #eaf4ff;
          color: var(--blue);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .msc-home .news-card h3 {
          color: var(--navy);
          font: 800 17px Manrope;
          margin: 17px 0 8px;
        }

        .msc-home .news-card p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
        }

        .msc-home .cta {
          text-align: center;
          padding: 70px 7%;
          background: linear-gradient(120deg,#1457a4,#278de8);
          color: white;
        }

        .msc-home .cta h2 {
          font: 800 clamp(28px,3.5vw,40px) Manrope;
          margin: 0 0 12px;
        }

        .msc-home .cta p {
          color: #e0efff;
          font-size: 14px;
          margin-bottom: 25px;
        }

        .msc-home .cta .primary-btn {
          background: #fff;
          color: #145ba9;
        }

        .msc-home .footer {
          background: #0b2342;
          color: #c7d8eb;
          padding: 60px 7% 20px;
        }

        .msc-home .footer-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
          gap: 35px;
        }

        .msc-home .footer h3 {
          color: #fff;
          font: 800 16px Manrope;
          margin: 0 0 19px;
        }

        .msc-home .footer p {
          color: #b8cbe1;
          font-size: 12px;
          line-height: 1.9;
        }

        .msc-home .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: white;
          font: 800 15px Manrope;
        }

        .msc-home .footer-logo {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 10px;
          background: linear-gradient(135deg,#1769d2,#38a0ed);
          display: grid;
          place-items: center;
          color: white;
          font: 800 21px Manrope;
        }

        .msc-home .footer-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .msc-home .footer-links a {
          color: #c7d8eb;
          font-size: 12px;
          transition: .2s;
        }

        .msc-home .footer-links a:hover { color: #8bcaff; }

        .msc-home .social-links {
          display: flex;
          gap: 9px;
          flex-wrap: wrap;
          margin-top: 15px;
        }

        .msc-home .social-links a {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border: 1px solid #ffffff40;
          border-radius: 9px;
          color: white;
          font-size: 13px;
          font-weight: 800;
          transition: .25s;
        }

        .msc-home .social-links a:hover {
          background: var(--blue);
          border-color: var(--blue);
          color: white;
          transform: translateY(-4px);
        }

        .msc-home .softuition {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: white;
          margin-top: 10px;
          font-size: 14px;
        }

        .msc-home .softuition:hover { color: #8bcaff; }

        .msc-home .footer-bottom {
          max-width: 1200px;
          margin: 40px auto 0;
          padding-top: 19px;
          border-top: 1px solid #ffffff22;
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          color: #94abc4;
          font-size: 11px;
        }

        .msc-home .footer-bottom a { color: #9ed2ff; }

        @media(max-width:1150px) {
          .msc-home .nav-links { gap: 10px; }
          .msc-home .nav-links > a { font-size: 10px; }
          .msc-home .course-grid,
          .msc-home .facility-grid { grid-template-columns: repeat(2,1fr); }
        }

        @media(max-width:900px) {
          .msc-home .menu-button { display: block; }

          .msc-home .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            padding: 15px 6% 22px;
            background: white;
            box-shadow: 0 15px 25px #102c5018;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            max-height: 75vh;
            overflow-y: auto;
          }

          .msc-home .nav-links.open { display: flex; }

          .msc-home .nav-links > a {
            font-size: 14px;
            padding: 13px 4px;
            border-bottom: 1px solid var(--line);
          }

          .msc-home .nav-links .nav-button {
            text-align: center;
            margin-top: 12px;
          }

          .msc-home .about-grid { gap: 30px; }
          .msc-home .footer-grid { grid-template-columns: repeat(2,1fr); }
        }
 
        @media(max-width:650px) {
          .msc-home .topbar {
            justify-content: center;
            text-align: center;
          }

          .msc-home .topbar-info { display: none; }
          .msc-home .navbar { min-height: 70px; padding: 11px 5%; }
          .msc-home .brand-logo { width: 42px; height: 42px; }
          .msc-home .brand-text { font-size: 12px; }
          .msc-home .brand-text small { font-size: 8px; }

          .msc-home .hero {
            min-height: 570px;
            padding: 65px 6%;
            background-position: 58% center;
          }

          .msc-home .hero h1 {
            font-size: 39px;
            letter-spacing: -1.2px;
          }

          .msc-home .hero p { font-size: 13px; }
          .msc-home .hero-points { gap: 12px; }
          .msc-home .ticker { padding: 10px 5%; gap: 9px; }
          .msc-home .section { padding: 62px 6%; }

          .msc-home .about-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .msc-home .about-image { height: 290px; }
          .msc-home .about-content h2 { font-size: 30px; }

          .msc-home .highlight-strip { padding: 0 6% 50px; }
          .msc-home .highlight-grid { grid-template-columns: repeat(2,1fr); }
          .msc-home .highlight { padding: 20px 8px; }
          .msc-home .highlight:nth-child(2) { border-right: 0; }
          .msc-home .highlight:nth-child(-n+2) {
            border-bottom: 1px solid var(--line);
          }

          .msc-home .course-grid,
          .msc-home .facility-grid { grid-template-columns: 1fr; }

          .msc-home .course-card p { min-height: 0; }

          .msc-home .principal-inner {
            grid-template-columns: 1fr;
            text-align: center;
            justify-items: center;
          }

          .msc-home .principal-section { padding: 55px 6%; }

          .msc-home .info-grid,
          .msc-home .news-grid { grid-template-columns: 1fr; }

          .msc-home .gallery-grid { grid-template-columns: repeat(2,1fr); }
          .msc-home .gallery-card { height: 165px; }
          .msc-home .gallery-caption {
            font-size: 12px;
            padding: 20px 10px 12px;
          }

          .msc-home .footer { padding: 48px 6% 18px; }
          .msc-home .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .msc-home .footer-bottom { margin-top: 28px; }
        }
    .company-logo {
  width: 150px;
  height: 75px;
  object-fit: contain;
  display: block;
}

        @media(max-width:390px) {
          .msc-home .hero h1 { font-size: 33px; }
          .msc-home .hero-buttons a { width: 100%; }
          .msc-home .check-grid { grid-template-columns: 1fr; }
          .msc-home .gallery-grid { grid-template-columns: 1fr; }
          .msc-home .gallery-card { height: 205px; }
          .msc-home .fee-table th,
          .msc-home .fee-table td {
            padding: 11px 8px;
            font-size: 11px;
          }
        }
      `}</style>

      {/* TOP BAR */}
      <div className="topbar">
        <strong>MADHAV SCIENCE COLLEGE</strong>
        <div className="topbar-info">
          <span>✦ Learn • Grow • Succeed</span>
          <span>Welcome to our college website</span>
        </div>
      </div>

      {/* NAVBAR */}
      <header className="navbar">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-logo">M</span>
          <span className="brand-text">
            MADHAV SCIENCE COLLEGE
            <small>LEARN • GROW • SUCCEED</small>
          </span>
        </Link>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navigation.map(([label, href]) =>
            href.startsWith("/") ? (
              <Link key={label} to={href} onClick={closeMenu}>
                {label}
              </Link>
            ) : (
              <a key={label} href={href} onClick={closeMenu}>
                {label}
              </a>
            )
          )}

          <Link
            className="nav-button"
            to="/admission-enquiry"
            onClick={closeMenu}
          >
            Enquiry Now ↗
          </Link>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-label">
              ✦ WELCOME TO MADHAV SCIENCE COLLEGE
            </div>

            <h1>
              Discover Your Potential.
              <br />
              <span>Shape Your Future.</span>
            </h1>

            <p>
              Education is the foundation of a brighter tomorrow.
              Explore academic opportunities, develop your knowledge
              and take the next step towards your goals with Madhav
              Science College.
            </p>

            <div className="hero-buttons">
              <Link className="primary-btn" to="/admission-enquiry">
                Explore Admissions →
              </Link>

              <a className="secondary-btn" href="#about">
                Discover Our College
              </a>
            </div>

            <div className="hero-points">
              <span>Learn with purpose</span>
              <span>Grow with confidence</span>
              <span>Build your future</span>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="ticker">
          <span className="ticker-label">LATEST UPDATES</span>
          <marquee scrollAmount="5">
            ✦ Welcome to Madhav Science College ✦ Explore Academic
            Programmes ✦ Admission Enquiry Available ✦ Learn Today,
            Lead Tomorrow ✦
          </marquee>
        </div>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="about-grid">
            <img
              className="about-image"
              src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1000&q=85"
              alt="Academic library and learning environment"
              loading="lazy"
              onError={handleImageError}
            />

            <div className="about-content">
              <span>ABOUT MADHAV SCIENCE COLLEGE</span>

              <h2>
                Learning Today.
                <br />
                Leading Tomorrow.
              </h2>

              <p>
                Madhav Science College provides a space to explore
                academic interests, build knowledge and work towards
                educational goals.
              </p>

              <p>
                Our website brings together important information
                about academic programmes, campus facilities,
                admissions and student resources.
              </p>

              <div className="check-grid">
                <div><span>✓</span> Academic Learning</div>
                <div><span>✓</span> Student Development</div>
                <div><span>✓</span> Practical Skills</div>
                <div><span>✓</span> Campus Activities</div>
              </div>

              <Link className="primary-btn" to="/admission-enquiry">
                Know More →
              </Link>
            </div>
          </div>
        </section>

        {/* COLLEGE HIGHLIGHTS */}
        <section className="highlight-strip">
          <div className="highlight-grid">
            <div className="highlight">
              <strong>01</strong>
              <span>Academic Learning</span>
            </div>
            <div className="highlight">
              <strong>02</strong>
              <span>Student Growth</span>
            </div>
            <div className="highlight">
              <strong>03</strong>
              <span>Practical Skills</span>
            </div>
            <div className="highlight">
              <strong>04</strong>
              <span>Future Opportunities</span>
            </div>
          </div>
        </section>

        {/* ACADEMICS */}
        <section className="section academic-section" id="academics">
          <Heading
            eyebrow="ACADEMIC PROGRAMMES"
            title="Explore Our Academic Courses"
            description="Discover the programmes listed below. Contact the college for current availability and admission details."
          />

          <div className="course-grid">
            {courses.map((course) => (
              <article className="course-card" key={course.name}>
                <div className="course-icon">{course.icon}</div>
                <h3>{course.name}</h3>
                <span className="duration">{course.duration}</span>
                <p>{course.description}</p>

                <Link
                  className="course-link"
                  to="/admission-enquiry"
                >
                  Course Enquiry →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* PRINCIPAL MESSAGE */}
        <section className="principal-section">
          <div className="principal-inner">
            <div className="principal-icon">P</div>

            <div>
              <small>A MESSAGE FOR STUDENTS</small>
              <h2>Guidance, Learning & Possibilities</h2>

              <p>
                At Madhav Science College, students are encouraged
                to stay curious, develop their abilities and make
                the most of educational opportunities. This section
                can be updated with the Principal's approved
                official message.
              </p>

              <strong>Principal's Message | Madhav Science College</strong>
            </div>
          </div>
        </section>

        {/* FACILITIES */}
        <section className="section" id="facilities">
          <Heading
            eyebrow="CAMPUS EXPERIENCE"
            title="Facilities & Learning Environment"
            description="Explore areas that support academic learning, practical experience and student development."
          />

          <div className="facility-grid">
            {facilities.map((item) => (
              <article className="facility-card" key={item.title}>
                <div className="facility-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FEE STRUCTURE */}
        <section className="section academic-section" id="fees">
          <Heading
            eyebrow="ADMISSION INFORMATION"
            title="Fee Structure"
            description="Explore the sample annual fee amounts for the listed programmes."
          />

          <div className="fee-box">
            <table className="fee-table">
              <thead>
                <tr>
                  <th>Programme</th>
                  <th>Duration</th>
                  <th>Annual Fee</th>
                </tr>
              </thead>

              <tbody>
                {courses.map((course) => (
                  <tr key={course.name}>
                    <td>{course.name}</td>
                    <td>{course.duration}</td>
                    <td>{course.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="fee-note">
            Note: The fees displayed above are sample demo amounts
            for website presentation only. These are not official
            college fees. Please contact the college office for
            verified fee details.
          </p>
        </section>

        {/* COLLEGE RESOURCES */}
        <section className="section">
          <Heading
            eyebrow="COLLEGE INFORMATION"
            title="Explore College Resources"
            description="Important institutional and student information in one place."
          />

          <div className="info-grid">
            <article className="info-card">
              <div className="info-icon">🏛️</div>
              <h3>Organization Structure</h3>
              <p>
                Information about college administration and
                institutional organization.
              </p>
            </article>

            <article className="info-card">
              <div className="info-icon">📋</div>
              <h3>Committees</h3>
              <p>
                Information about college committees and
                student-related institutional activities.
              </p>
            </article>

            <article className="info-card">
              <div className="info-icon">🎯</div>
              <h3>Student Resources</h3>
              <p>
                Explore academic information and resources
                supporting the student journey.
              </p>
            </article>
          </div>
        </section>

        {/* GALLERY */}
        <section className="section gallery-section" id="gallery">
          <Heading
            eyebrow="CAMPUS GALLERY"
            title="A Glimpse of College Life"
            description="Explore a visual showcase of learning spaces, campus environments and student experiences."
          />

          <div className="gallery-grid">
            {gallery.map((item) => (
              <div className="gallery-card" key={item.title}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={handleImageError}
                />
                <div className="gallery-caption">{item.title}</div>
              </div>
            ))}
          </div>
        </section>

        {/* NEWS & NOTICES */}
        <section className="section" id="news">
          <Heading
            eyebrow="STAY INFORMED"
            title="News & Notices"
            description="Keep up with important college announcements and student information."
          />

          <div className="news-grid">
            {notices.map((item) => (
              <article className="news-card" key={item.title}>
                <span className="news-category">
                  {item.category}
                </span>

                <h3>
                  {item.icon} {item.title}
                </h3>

                <p>{item.description}</p>

                <Link
                  className="course-link"
                  to="/admission-enquiry"
                >
                  Contact College →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ADMISSION CTA */}
        <section className="cta">
          <h2>Your Next Chapter Starts Here!</h2>
          <p>
            Take the first step towards your educational goals.
            Connect with Madhav Science College.
          </p>

          <Link className="primary-btn" to="/admission-enquiry">
            Apply / Enquire Now →
          </Link>
        </section>
      </main>

      {/* COMPLETE FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-grid">

          {/* COLLEGE DETAILS */}
          <div>
            <div className="footer-brand">
              <span className="footer-logo">M</span>
              MADHAV SCIENCE COLLEGE
            </div>

            <p>Learn • Grow • Succeed</p>

            <p>
              Committed to academic learning, student development
              and educational opportunities.
            </p>

            <p>📍 College Address: [Madhav Science College, Ujjain, Madhya Pradesh, India]</p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3>Quick Links</h3>

            <div className="footer-links">
              {navigation.map(([label, href]) =>
                href.startsWith("/") ? (
                  <Link key={label} to={href}>
                    {label}
                  </Link>
                ) : (
                  <a key={label} href={href}>
                    {label}
                  </a>
                )
              )}
            </div>
          </div>

          {/* STUDENT CORNER */}
          <div>
            <h3>Student Corner</h3>

            <div className="footer-links">
              <a href="#academics">Academic Programmes</a>
              <a href="#fees">Fee Structure</a>
              <a href="#facilities">Campus Facilities</a>
              <a href="#gallery">College Gallery</a>
              <a href="#news">News & Notices</a>

              <Link to="/admission-enquiry">
                Admission Enquiry
              </Link>

              <Link to="/admin-login">
                Admin Login
              </Link>
            </div>
          </div>

          {/* CONTACT & SOCIAL */}
          <div>
            <h3>Contact Information</h3>

            <p>📞 Phone: [+91 98765 43210]</p>
            <p>✉ Email: [madhavclg123@gmail.com]</p>

            <h3 style={{ marginTop: 22 }}>Follow Us</h3>

            <div className="social-links">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
              >
                f
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                in
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
              >
                ▶
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                ◎
              </a>
            </div>

            <h3 style={{ marginTop: 25 }}>Website Partner</h3>

            <a
              className="softuition"
              href="https://www.softuitionitsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
  src={companyLogo}
  alt="Softuition IT Solutions"
  className="company-logo"
/>
              <span>Softuition IT Solutions ↗</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Madhav Science College.
            All Rights Reserved.
          </span>

          <span>
            Designed & Developed by{" "}
            <a
              href="https://www.softuitionitsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Softuition IT Solutions
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
