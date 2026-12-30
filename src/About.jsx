
import React from "react";
import { Link } from "react-router";
import "./components/About.css";

export default function About() {
  return (
    <div className="about-page">

      {/* NAVBAR */}
      <header className="about-navbar">
        <Link to="/" className="about-logo">
          INFO<span>SOFT</span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/locations">Locations</Link>
          <Link to="/about" className="active">About</Link>
          <Link to="/careers">Careers</Link>
        </nav>

        <div className="about-auth">
          <Link to="/login">Login</Link>
          <Link to="/signup" className="about-signup">Sign Up</Link>
        </div>
      </header>

      {/* HERO */}
      <section className="about-hero">
        <p className="about-eyebrow">ABOUT INFOSOFT</p>

        <h1>
          One Platform.
          <br />
          <span>Endless Tech Discoveries.</span>
        </h1>

        <p>
          Your gateway to discovering, exploring and understanding
          software companies around the world.
        </p>

        <Link to="/locations" className="about-hero-button">
          Explore Companies →
        </Link>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro">
        <div className="about-intro-left">
          <p className="about-eyebrow">WHO WE ARE</p>
          <h2>
            Everything About
            <br />
            <span>Software Companies.</span>
          </h2>
        </div>

        <div className="about-intro-right">
          <p>
            INFOSOFT is a software company information portal designed
            to bring information about technology companies together
            in one convenient platform.
          </p>

          <p>
            From global technology leaders to growing Indian software
            companies, users can explore company profiles, industries,
            locations and career-related information.
          </p>

          <p>
            Our goal is to make company discovery easier for students,
            job seekers and anyone interested in the technology industry.
          </p>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-mission">
        <div className="about-mission-card">
          <span>01 / OUR MISSION</span>
          <h2>Make Company Information Accessible.</h2>
          <p>
            To organize useful software company information in one
            platform so people can discover and understand companies
            more easily.
          </p>
        </div>

        <div className="about-mission-card vision">
          <span>02 / OUR VISION</span>
          <h2>Connect People With the Tech World.</h2>
          <p>
            To become a useful destination for exploring the global
            software industry and learning about technology companies.
          </p>
        </div>
      </section>

      {/* WHO CAN USE */}
      <section className="about-audience">
        <div className="about-heading">
          <p className="about-eyebrow">WHO CAN USE INFOSOFT?</p>
          <h2>Built for Every Tech Explorer.</h2>
          <p>
            Whether you are studying, searching for a job or simply
            curious about technology companies.
          </p>
        </div>

        <div className="about-audience-grid">
          <article className="about-audience-card">
            <div className="about-card-number">01</div>
            <div className="about-card-icon">🎓</div>
            <h3>Students</h3>
            <p>
              Discover companies, understand different industries
              and explore possible career paths.
            </p>
          </article>

          <article className="about-audience-card">
            <div className="about-card-number">02</div>
            <div className="about-card-icon">💼</div>
            <h3>Job Seekers</h3>
            <p>
              Explore company profiles, locations and career-related
              information to support your job search.
            </p>
          </article>

          <article className="about-audience-card">
            <div className="about-card-number">03</div>
            <div className="about-card-icon">🌐</div>
            <h3>General Users</h3>
            <p>
              Learn about software companies, their services and
              their place in the technology industry.
            </p>
          </article>
        </div>
      </section>

      {/* FEATURES */}
      <section className="about-features">
        <div className="about-heading">
          <p className="about-eyebrow">WHAT WE OFFER</p>
          <h2>Explore INFOSOFT Features.</h2>
        </div>

        <div className="about-features-grid">
          <article>
            <span>01</span>
            <h3>Company Directory</h3>
            <p>
              Explore software companies and their basic information
              in one organized directory.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Location Discovery</h3>
            <p>
              Discover companies by country, state and city.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Company Comparison</h3>
            <p>
              Compare selected companies using relevant company
              information and details.
            </p>
          </article>

          <article>
            <span>04</span>
            <h3>Career Exploration</h3>
            <p>
              Find career-related company information and explore
              official career resources.
            </p>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <p className="about-eyebrow">START EXPLORING</p>
        <h2>
          Your Tech Discovery
          <br />
          Starts Here.
        </h2>
        <p>
          Explore the companies shaping the world of technology.
        </p>

        <Link to="/locations" className="about-hero-button">
          Discover Companies →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <Link to="/" className="about-logo">
          INFO<span>SOFT</span>
        </Link>

        <p>Explore. Discover. Understand the Software World.</p>

        <div>
          <Link to="/">Home</Link>
          <Link to="/locations">Locations</Link>
          <Link to="/careers">Careers</Link>
        </div>

        <small>© 2026 INFOSOFT. All rights reserved.</small>
      </footer>

    </div>
  );
}
