import React, { useState } from "react";
import { useSearchParams, Link } from "react-router";
import "./components/Explore.css";

const companies = [
  {
    name: "Zoho",
    category: "SaaS",
    country: "India",
    city: "Chennai",
    description: "Business software, cloud applications and productivity tools.",
    website: "https://www.zoho.com/",
  },
  {
    name: "Infosys",
    category: "IT Services",
    country: "India",
    city: "Bengaluru",
    description: "IT consulting, digital services and business technology solutions.",
    website: "https://www.infosys.com/",
  },
  {
    name: "TCS",
    category: "IT Services",
    country: "India",
    city: "Mumbai",
    description: "Technology services, consulting and enterprise solutions.",
    website: "https://www.tcs.com/",
  },
  {
    name: "Wipro",
    category: "IT Services",
    country: "India",
    city: "Bengaluru",
    description: "Technology consulting and digital transformation services.",
    website: "https://www.wipro.com/",
  },
  {
    name: "Google",
    category: "Internet & Cloud",
    country: "United States",
    city: "Mountain View",
    description: "Search, cloud computing, AI and internet-based products.",
    website: "https://about.google/",
  },
  {
    name: "Microsoft",
    category: "Software & Cloud",
    country: "United States",
    city: "Redmond",
    description: "Software products, cloud platforms and AI technologies.",
    website: "https://www.microsoft.com/",
  },
  {
    name: "Amazon",
    category: "E-commerce & Cloud",
    country: "United States",
    city: "Seattle",
    description: "E-commerce, cloud infrastructure and digital services.",
    website: "https://www.aboutamazon.com/",
  },
  {
    name: "IBM",
    category: "IT & Consulting",
    country: "United States",
    city: "Armonk",
    description: "Enterprise technology, AI, consulting and hybrid cloud.",
    website: "https://www.ibm.com/",
  },
];

const categories = [
  "All",
  "IT Services",
  "SaaS",
  "Internet & Cloud",
  "Software & Cloud",
  "E-commerce & Cloud",
  "IT & Consulting",
];

const industries = [
  { name: "Artificial Intelligence", symbol: "AI", description: "Machine learning, automation and intelligent systems." },
  { name: "Cloud Computing", symbol: "CL", description: "Cloud platforms, storage and infrastructure." },
  { name: "Cybersecurity", symbol: "CS", description: "Digital security, privacy and threat protection." },
  { name: "Web Development", symbol: "WEB", description: "Websites, web applications and platforms." },
  { name: "Data Science", symbol: "DS", description: "Data analysis, insights and predictive models." },
  { name: "Mobile Applications", symbol: "APP", description: "Android, iOS and cross-platform applications." },
];

export default function Explore() {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("technology") || ""
  );

  const [category, setCategory] = useState("All");
  const [country, setCountry] = useState("All");

  const filteredCompanies = companies.filter((company) => {
    const matchesCategory =
      category === "All" || company.category === category;

    const matchesCountry =
      country === "All" || company.country === country;

    const searchableText = [
      company.name,
      company.category,
      company.country,
      company.city,
      company.description,
    ].join(" ").toLowerCase();

    return (
      matchesCategory &&
      matchesCountry &&
      searchableText.includes(search.toLowerCase())
    );
  });

  return (

    <div className="explore-page">
      <nav className="explore-navbar">
        <Link to="/" className="explore-logo">INFO<span>SOFT</span></Link>

        <div className="explore-nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore" className="active">Explore</Link>
          <Link to="/technologies">Technologies</Link>
          <Link to="/locations">Locations</Link>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
        </div>

        <div className="explore-auth">
          <Link to="/login">Login</Link>
          <Link to="/signup" className="explore-signup">Sign Up</Link>
        </div>
      </nav>

      <header className="explore-hero">
        <p className="explore-eyebrow">YOUR SOFTWARE WORLD STARTS HERE</p>
        <h1>Explore. Discover.<br /><span>Know More.</span></h1>
        <p>
          Find software companies, understand their industries,
          and discover the technology world in one place.
        </p>
        <a href="#company-directory" className="explore-hero-button">
          Explore Companies ↓
        </a>
      </header>

      <main className="explore-main">
        <section className="explore-intro">
          <div>
            <p className="explore-eyebrow">DISCOVER COMPANIES</p>
            <h2>Find Your Next Discovery</h2>
            <p>
              Search companies by name, industry, location or business area.
            </p>
          </div>
          <div className="explore-stat">
            <strong>{companies.length.toString().padStart(2, "0")}</strong>
            <span>Sample companies</span>
          </div>
        </section>

        <section id="company-directory" className="explore-directory">
          <div className="explore-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search company, industry, city or country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="explore-filter-row">
            <div>
              <label>Industry</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label>Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                <option value="All">All Countries</option>
                <option value="India">India</option>
                <option value="United States">United States</option>
              </select>
            </div>
          </div>

          <div className="explore-results-heading">
            <h2>Company Directory</h2>
            <span>{filteredCompanies.length} results found</span>
          </div>

          <div className="explore-company-grid">
            {filteredCompanies.map((company) => (
              <article className="explore-company-card" key={company.name}>
                <div className="explore-company-top">
                  <div className="explore-company-logo">
                    {company.name.substring(0, 2).toUpperCase()}
                  </div>
                  <span>{company.category}</span>
                </div>

                <h3>{company.name}</h3>
                <p>{company.description}</p>

                <div className="explore-company-location">
                  <span>⌖</span> {company.city}, {company.country}
                </div>

                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Official Website ↗
                </a>
              </article>
            ))}
          </div>

          {filteredCompanies.length === 0 && (
            <div className="explore-empty">
              <h3>No matching companies</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </section>

        <section className="explore-industries">
          <p className="explore-eyebrow">EXPLORE BY INTEREST</p>
          <h2>Discover Technology Industries</h2>
          <p className="explore-section-description">
            Learn about important technology fields and the areas they cover.
          </p>

          <div className="explore-industry-grid">
            {industries.map((industry) => (
              <Link
                to="/technologies"
                className="explore-industry-card"
                key={industry.name}
              >
                <div>{industry.symbol}</div>
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
                <span>Explore technology ↗</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="explore-cta">
          <div>
            <p className="explore-eyebrow">MAKE INFORMED DECISIONS</p>
            <h2>Compare companies and discover opportunities.</h2>
            <p>Company comparison will be added in a future frontend phase.</p>
          </div>
          <Link to="/careers">Explore Careers ↗</Link>
        </section>
      </main>

      <footer className="explore-footer">
        <Link to="/" className="explore-logo">INFO<span>SOFT</span></Link>
        <p>Discover the world of software companies.</p>
        <span>© 2026 INFOSOFT. All rights reserved.</span>
      </footer>
    </div>
  );
}
