
import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import "./components/Careers.css";

const companies = [
  {
    name: "Zoho",
    category: "Software & SaaS",
    location: "Chennai, India",
    type: "Freshers",
    website: "https://www.zoho.com/careers/",
    code: "ZO",
    description: "Explore software development, support and business roles.",
  },
  {
    name: "Infosys",
    category: "IT Services",
    location: "Bengaluru, India",
    type: "Freshers",
    website: "https://www.infosys.com/careers/",
    code: "IN",
    description: "Explore technology, consulting and graduate opportunities.",
  },
  {
    name: "TCS",
    category: "IT Services",
    location: "Mumbai, India",
    type: "Freshers",
    website: "https://www.tcs.com/careers",
    code: "TC",
    description: "Explore entry-level and professional technology careers.",
  },
  {
    name: "Wipro",
    category: "IT Services",
    location: "Bengaluru, India",
    type: "Internships",
    website: "https://careers.wipro.com/",
    code: "WI",
    description: "Explore internships and technology career opportunities.",
  },
  {
    name: "Google",
    category: "Technology",
    location: "United States",
    type: "Experienced",
    website: "https://www.google.com/about/careers/applications/",
    code: "GO",
    description: "Explore engineering, product and business opportunities.",
  },
  {
    name: "Microsoft",
    category: "Software & Cloud",
    location: "United States",
    type: "Internships",
    website: "https://jobs.careers.microsoft.com/",
    code: "MS",
    description: "Explore software, cloud, AI and internship opportunities.",
  },
  {
    name: "Amazon",
    category: "E-commerce & Cloud",
    location: "United States",
    type: "Experienced",
    website: "https://www.amazon.jobs/",
    code: "AM",
    description: "Explore technology, operations and corporate careers.",
  },
  {
    name: "IBM",
    category: "IT & Consulting",
    location: "United States",
    type: "Freshers",
    website: "https://www.ibm.com/careers",
    code: "IB",
    description: "Explore consulting, software and technology careers.",
  },
];

const categories = [
  "All",
  "Freshers",
  "Internships",
  "Experienced",
];

export default function Careers() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesCategory =
        selectedCategory === "All" ||
        company.type === selectedCategory;

      const query = search.toLowerCase();

      const matchesSearch =
        company.name.toLowerCase().includes(query) ||
        company.category.toLowerCase().includes(query) ||
        company.location.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  return (
    <div className="careers-page">

      {/* NAVBAR */}
      <header className="careers-navbar">
        <Link to="/" className="careers-logo">
          INFO<span>SOFT</span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/locations">Locations</Link>
          <Link to="/about">About</Link>
          <Link to="/careers" className="active">Careers</Link>
        </nav>

        <div className="careers-auth">
          <Link to="/login">Login</Link>
          <Link to="/signup" className="careers-signup">
            Sign Up
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="careers-hero">
        <p className="careers-eyebrow">BUILD YOUR FUTURE</p>

        <h1>
          Discover Your
          <br />
          <span>Next Opportunity.</span>
        </h1>

        <p>
          Explore career portals, internships and job opportunities
          from leading software companies around the world.
        </p>

        <a href="#career-companies" className="careers-hero-button">
          Explore Career Portals ↓
        </a>
      </section>

      {/* CAREER CATEGORIES */}
      <section className="careers-categories">
        <div className="careers-heading">
          <p className="careers-eyebrow">EXPLORE OPPORTUNITIES</p>
          <h2>Find Your Career Path.</h2>
          <p>
            Discover different opportunities available across the
            technology industry.
          </p>
        </div>

        <div className="career-category-grid">
          <article className="career-category-card">
            <span>01</span>
            <div>🎓</div>
            <h3>Freshers</h3>
            <p>
              Explore entry-level roles and graduate hiring
              opportunities.
            </p>
          </article>

          <article className="career-category-card">
            <span>02</span>
            <div>💻</div>
            <h3>Internships</h3>
            <p>
              Discover internship programs and practical
              learning opportunities.
            </p>
          </article>

          <article className="career-category-card">
            <span>03</span>
            <div>🚀</div>
            <h3>Experienced</h3>
            <p>
              Explore professional roles and career advancement
              opportunities.
            </p>
          </article>
        </div>
      </section>

      {/* COMPANY CAREER PORTALS */}
      <section className="career-companies" id="career-companies">
        <div className="careers-heading">
          <p className="careers-eyebrow">COMPANY CAREER DIRECTORY</p>
          <h2>Explore Company Careers.</h2>
          <p>
            Find official career websites of leading software companies.
          </p>
        </div>

        <div className="career-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search company, location or industry..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="career-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "selected" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="career-company-grid">
          {filteredCompanies.length > 0 ? (
            filteredCompanies.map((company) => (
              <article
                className="career-company-card"
                key={company.name}
              >
                <div className="career-company-top">
                  <div className="career-company-logo">
                    {company.code}
                  </div>

                  <span>{company.type}</span>
                </div>

                <h3>{company.name}</h3>

                <p className="career-company-category">
                  {company.category}
                </p>

                <p className="career-company-description">
                  {company.description}
                </p>

                <div className="career-company-location">
                  <span>⌖</span>
                  {company.location}
                </div>

                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="career-company-link"
                >
                  Visit Career Portal ↗
                </a>
              </article>
            ))
          ) : (
            <div className="career-empty">
              <h3>No companies found</h3>
              <p>Try another company or location.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        <p className="career-disclaimer">
          INFOSOFT provides links to official company career websites.
          Job availability, eligibility and application deadlines are
          determined by the respective companies. The categories above
          are discovery labels, not confirmation of currently open roles.
        </p>
      </section>

      {/* STUDENT SECTION */}
      <section className="career-student">
        <div>
          <p className="careers-eyebrow">FOR STUDENTS</p>
          <h2>
            Your Career Journey
            <br />
            Starts With Discovery.
          </h2>

          <p>
            Learn about software companies, understand different
            technology industries and explore the career paths
            that interest you.
          </p>

          <Link to="/locations" className="careers-hero-button">
            Discover Companies →
          </Link>
        </div>

        <div className="career-student-points">
          <div>
            <span>01</span>
            <h3>Explore Companies</h3>
            <p>Learn about technology companies and their work.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Understand Industries</h3>
            <p>Discover different fields in the software industry.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Find Opportunities</h3>
            <p>Visit official career portals to explore openings.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="careers-footer">
        <Link to="/" className="careers-logo">
          INFO<span>SOFT</span>
        </Link>

        <p>Explore. Discover. Understand the Software World.</p>

        <div>
          <Link to="/">Home</Link>
          <Link to="/locations">Locations</Link>
          <Link to="/about">About</Link>
        </div>

        <small>© 2026 INFOSOFT. All rights reserved.</small>
      </footer>

    </div>
  );
}
