import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import "./components/Locations.css";

const companies = [
  {
    name: "Zoho",
    category: "SaaS",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    code: "ZO",
    website: "https://www.zoho.com/",
    description: "Cloud-based business software and productivity applications.",
  },
  {
    name: "Infosys",
    category: "IT Services",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    code: "IN",
    website: "https://www.infosys.com/",
    description: "Technology consulting, digital services and IT solutions.",
  },
  {
    name: "TCS",
    category: "IT Services",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    code: "TC",
    website: "https://www.tcs.com/",
    description: "IT services, consulting and business solutions.",
  },
  {
    name: "Wipro",
    category: "IT Services",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    code: "WI",
    website: "https://www.wipro.com/",
    description: "Technology services and business transformation.",
  },
  {
    name: "Google",
    category: "Internet & Cloud",
    city: "Mountain View",
    state: "California",
    country: "United States",
    code: "GO",
    website: "https://about.google/",
    description: "Internet services, search technology and cloud computing.",
  },
  {
    name: "Microsoft",
    category: "Software & Cloud",
    city: "Redmond",
    state: "Washington",
    country: "United States",
    code: "MS",
    website: "https://www.microsoft.com/",
    description: "Software products, cloud platforms and AI technology.",
  },
  {
    name: "Amazon",
    category: "E-commerce & Cloud",
    city: "Seattle",
    state: "Washington",
    country: "United States",
    code: "AM",
    website: "https://www.aboutamazon.com/",
    description: "E-commerce, cloud computing and digital services.",
  },
  {
    name: "IBM",
    category: "IT & Consulting",
    city: "Armonk",
    state: "New York",
    country: "United States",
    code: "IB",
    website: "https://www.ibm.com/",
    description: "Enterprise technology, consulting and AI solutions.",
  },
];

const countries = ["All", "India", "United States"];

export default function Locations() {
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [search, setSearch] = useState("");

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesCountry =
        selectedCountry === "All" ||
        company.country === selectedCountry;

      const searchText = search.toLowerCase();

      const matchesSearch =
        company.name.toLowerCase().includes(searchText) ||
        company.city.toLowerCase().includes(searchText) ||
        company.state.toLowerCase().includes(searchText) ||
        company.country.toLowerCase().includes(searchText) ||
        company.category.toLowerCase().includes(searchText);

      return matchesCountry && matchesSearch;
    });
  }, [selectedCountry, search]);

  return (
    <div className="locations-page">
      <header className="locations-navbar">
        <Link to="/" className="locations-logo">
          INFO<span>SOFT</span>
        </Link>

        <nav className="locations-nav-links">
          <Link to="/">Home</Link>
          <Link to="/locations" className="active">Locations</Link>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
        </nav>

        <div className="locations-auth-links">
          <Link to="/login" className="locations-login">Login</Link>
          <Link to="/signup" className="locations-signup">Sign Up</Link>
        </div>
      </header>

      <main>
        <section className="locations-hero">
          <p className="locations-eyebrow">EXPLORE THE TECH WORLD</p>

          <h1>
            Discover Companies
            <br />
            <span>Across the Globe.</span>
          </h1>

          <p className="locations-hero-description">
            Explore software companies by country, city and industry.
            Find out where the world's leading technology companies are based.
          </p>

          <div className="locations-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search company, city or country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        <section className="locations-content">
          <div className="locations-section-heading">
            <div>
              <p className="locations-eyebrow">COMPANY DIRECTORY</p>
              <h2>Explore by Location</h2>
              <p>Find technology companies and their locations.</p>
            </div>

            <span className="locations-count">
              {filteredCompanies.length} Companies
            </span>
          </div>

          <div className="country-filters">
            {countries.map((country) => (
              <button
                key={country}
                className={
                  selectedCountry === country ? "selected" : ""
                }
                onClick={() => setSelectedCountry(country)}
              >
                {country}
              </button>
            ))}
          </div>

          <div className="locations-grid">
            {filteredCompanies.length > 0 ? (
              filteredCompanies.map((company) => (
                <article className="location-company-card" key={company.name}>
                  <div className="location-card-top">
                    <div className="location-company-logo">
                      {company.code}
                    </div>

                    <span className="location-category">
                      {company.category}
                    </span>
                  </div>

                  <h3>{company.name}</h3>
                  <p className="location-description">
                    {company.description}
                  </p>

                  <div className="location-address">
                    <span>⌖</span>
                    <div>
                      <strong>{company.city}</strong>
                      <small>
                        {company.state}, {company.country}
                      </small>
                    </div>
                  </div>

                  <a
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="location-website"
                  >
                    Official Website ↗
                  </a>
                </article>
              ))
            ) : (
              <div className="locations-empty">
                <h3>No companies found</h3>
                <p>Try another company name, city or country.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setSelectedCountry("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="locations-info">
          <div>
            <p className="locations-eyebrow">GLOBAL TECHNOLOGY NETWORK</p>
            <h2>
              Technology has
              <br />
              <span>no boundaries.</span>
            </h2>
            <p>
              INFOSOFT brings company information together in one place,
              making it easier to explore the technology industry.
            </p>
          </div>

          <div className="locations-info-box">
            <span>01</span>
            <h3>Explore</h3>
            <p>Discover software companies around the world.</p>

            <span>02</span>
            <h3>Compare</h3>
            <p>Learn about different companies and their industries.</p>

            <span>03</span>
            <h3>Discover</h3>
            <p>Explore opportunities and company information.</p>
          </div>
        </section>
      </main>

      <footer className="locations-footer">
        <Link to="/" className="locations-logo">
          INFO<span>SOFT</span>
        </Link>

        <p>Explore. Discover. Understand the Software World.</p>

        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
        </div>

        <small>© 2026 INFOSOFT. All rights reserved.</small>
      </footer>
    </div>
  );
}