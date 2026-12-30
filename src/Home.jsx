
import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import "./components/Home.css";

const companies = [
  {
    name: "Zoho",
    short: "Z",
    category: "SaaS",
    country: "India",
    city: "Chennai",
    description: "Business software, productivity tools and cloud applications.",
    website: "https://www.zoho.com/",
    color: "#e7a13a",
  },
  {
    name: "Infosys",
    short: "I",
    category: "IT Services",
    country: "India",
    city: "Bengaluru",
    description: "IT consulting, digital services and business technology.",
    website: "https://www.infosys.com/",
    color: "#1688c9",
  },
  {
    name: "Google",
    short: "G",
    category: "Internet & Cloud",
    country: "USA",
    city: "Mountain View",
    description: "Internet services, cloud platforms and technology products.",
    website: "https://about.google/",
    color: "#4285f4",
  },
  {
    name: "Microsoft",
    short: "M",
    category: "Software & Cloud",
    country: "USA",
    city: "Redmond",
    description: "Software products, cloud computing and productivity solutions.",
    website: "https://www.microsoft.com/",
    color: "#00a4ef",
  },
  {
    name: "TCS",
    short: "T",
    category: "IT Services",
    country: "India",
    city: "Mumbai",
    description: "IT services, consulting and business solutions.",
    website: "https://www.tcs.com/",
    color: "#5a9bd5",
  },
  {
    name: "Wipro",
    short: "W",
    category: "IT Services",
    country: "India",
    city: "Bengaluru",
    description: "Technology services, consulting and digital transformation.",
    website: "https://www.wipro.com/",
    color: "#9b72cf",
  },
];

const categories = [
  "All",
  "IT Services",
  "SaaS",
  "Software & Cloud",
  "Internet & Cloud",
];

const industries = [
  {
    name: "IT Services",
    description: "Technology consulting and enterprise solutions",
    symbol: "IT",
  },
  {
    name: "SaaS",
    description: "Cloud-based software and subscription products",
    symbol: "SA",
  },
  {
    name: "Artificial Intelligence",
    description: "AI, machine learning and intelligent systems",
    symbol: "AI",
  },
  {
    name: "Cloud Computing",
    description: "Cloud platforms, infrastructure and services",
    symbol: "CL",
  },
  {
    name: "Cybersecurity",
    description: "Digital security and information protection",
    symbol: "CY",
  },
  {
    name: "FinTech",
    description: "Technology for finance and digital payments",
    symbol: "FI",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCompanies = useMemo(() => {
    const query = search.trim().toLowerCase();

    return companies.filter((company) => {
      const matchesCategory =
        activeCategory === "All" ||
        company.category === activeCategory;

      const searchableText = [
        company.name,
        company.category,
        company.country,
        company.city,
        company.description,
      ].join(" ").toLowerCase();

      return matchesCategory && searchableText.includes(query);
    });
  }, [search, activeCategory]);

  return (
    <div className="home-page">

      {/* NAVBAR */}
      <header className="home-navbar">
        <Link to="/home" className="home-logo">
          INFO<span>SOFT</span>
        </Link>

        <nav className="home-nav-links">
          <Link to="/home" className="nav-active">Home</Link>
          <Link to="/locations">Locations</Link>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
        </nav>

        <div className="home-nav-actions">
          <Link to="/login" className="nav-login">Login</Link>
          <Link to="/signup" className="nav-signup">Sign Up ↗</Link>
        </div>
      </header>

      {/* HERO */}
      <section className="home-hero">
        <div className="hero-glow"></div>

        <div className="hero-content">
          <span className="home-eyebrow">
            YOUR GATEWAY TO THE TECH WORLD
          </span>

          <h1>
            Discover the World
            <br />
            of <span>Software Companies.</span>
          </h1>

          <p>
            Explore companies, understand their products and services,
            discover their locations and learn about opportunities
            across the global technology industry.
          </p>

          <div className="hero-search">
            <span className="search-symbol">⌕</span>
            <input
              type="text"
              placeholder="Search companies, industries or locations..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                document.getElementById("popular-companies")
                  ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }}
            />
            <a href="#popular-companies" className="search-button">
              Explore
            </a>
          </div>

          <div className="hero-keywords">
            <span>Popular searches:</span>
            <button onClick={() => setSearch("Zoho")}>Zoho</button>
            <button onClick={() => setSearch("Infosys")}>Infosys</button>
            <button onClick={() => setSearch("Google")}>Google</button>
          </div>
        </div>

        <div className="hero-side-text">
          <span>DISCOVER</span>
          <span className="side-line"></span>
          <span>EXPLORE</span>
          <span className="side-line"></span>
          <span>LEARN</span>
        </div>

        <div className="hero-bottom-label">
          SOFTWARE COMPANY INFORMATION PORTAL
        </div>
      </section>

      {/* COMPANY DISCOVERY */}
      <section className="home-companies" id="popular-companies">
        <div className="home-section-heading">
          <div>
            <span className="home-eyebrow">START EXPLORING</span>
            <h2>Discover <span>Companies</span></h2>
            <p>
              Find information about technology companies from India
              and around the world.
            </p>
          </div>

          <div className="company-count">
            <strong>{filteredCompanies.length.toString().padStart(2, "0")}</strong>
            <span>COMPANIES SHOWN</span>
          </div>
        </div>

        <div className="company-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "filter-active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="home-company-grid">
          {filteredCompanies.map((company) => (
            <article className="home-company-card" key={company.name}>
              <div className="company-card-top">
                <div
                  className="company-monogram"
                  style={{ "--company-color": company.color }}
                >
                  {company.short}
                </div>
                <span className="company-category">{company.category}</span>
              </div>

              <h3>{company.name}</h3>
              <p>{company.description}</p>

              <div className="company-location">
                <span>⌖</span>
                {company.city}, {company.country}
              </div>

              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="company-website"
              >
                Official Website <span>↗</span>
              </a>
            </article>
          ))}

          {filteredCompanies.length === 0 && (
            <div className="home-empty">
              <h3>No matching companies found</h3>
              <p>Try another company name, category or location.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        <p className="sample-data-note">
          Initial sample company directory. Information and coverage
          will be expanded and verified as the platform develops.
        </p>
      </section>

      {/* INDUSTRIES */}
      <section className="home-industries">
        <div className="home-section-heading">
          <div>
            <span className="home-eyebrow">BROWSE BY CATEGORY</span>
            <h2>Explore <span>Industries</span></h2>
            <p>Discover companies based on their technology fields.</p>
          </div>
        </div>

        <div className="industry-grid">
          {industries.map((industry, index) => (
            <article className="industry-card" key={industry.name}>
              <div className="industry-symbol">{industry.symbol}</div>
              <span className="industry-number">0{index + 1}</span>
              <h3>{industry.name}</h3>
              <p>{industry.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* LOCATIONS PREVIEW */}
      <section className="home-locations">
        <div className="location-preview-content">
          <span className="home-eyebrow">COMPANIES AROUND THE WORLD</span>
          <h2>
            Explore by
            <br />
            <span>Location.</span>
          </h2>
          <p>
            Discover technology companies across different countries
            and cities. Start with India's technology hubs and explore
            the global software industry.
          </p>
          <Link to="/locations" className="home-gold-button">
            Explore Locations ↗
          </Link>
        </div>

        <div className="location-preview-list">
          {[
            ["01", "India", "Chennai · Bengaluru · Hyderabad"],
            ["02", "United States", "California · Seattle · New York"],
            ["03", "United Kingdom", "London · Cambridge · Manchester"],
            ["04", "Singapore", "Singapore"],
          ].map((place) => (
            <div className="location-preview-item" key={place[0]}>
              <span>{place[0]}</span>
              <div>
                <h3>{place[1]}</h3>
                <p>{place[2]}</p>
              </div>
              <span className="location-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON PROMO */}
      <section className="home-compare">
        <div className="compare-decoration">VS</div>
        <span className="home-eyebrow">MAKE INFORMED DISCOVERIES</span>
        <h2>
          Explore companies.
          <br />
          <span>Understand the differences.</span>
        </h2>
        <p>
          Compare company information, industries, products,
          services and locations in one place.
        </p>
        <div className="compare-preview">
          <div>ZOHO</div>
          <span>VS</span>
          <div>INFOSYS</div>
        </div>
        <span className="compare-coming-soon">
          COMPANY COMPARISON — COMING SOON
        </span>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/home" className="home-logo">
              INFO<span>SOFT</span>
            </Link>
            <p>
              Your destination to discover software companies,
              explore technology industries and learn about the
              global software ecosystem.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <Link to="/home">Home</Link>
            <Link to="/locations">Locations</Link>
            <Link to="/careers">Careers</Link>
          </div>

          <div className="footer-links">
            <h4>Information</h4>
            <Link to="/about">About INFOSOFT</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Create Account</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 INFOSOFT</span>
          <span>DISCOVER · EXPLORE · CONNECT</span>
        </div>
      </footer>

    </div>
  );
}
