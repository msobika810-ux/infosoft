
import React, { useState } from "react";
import { Link } from "react-router";
import "./components/Technologies.css";

const technologies = [
  {
    name: "Artificial Intelligence",
    short: "AI",
    category: "Emerging Tech",
    description: "Technology that enables machines to perform tasks that normally require human intelligence.",
    tools: ["Python", "TensorFlow", "PyTorch", "OpenAI"],
    companies: ["Google", "Microsoft", "IBM"],
  },
  {
    name: "Web Development",
    short: "WEB",
    category: "Development",
    description: "Building websites and web applications that people use through browsers.",
    tools: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    companies: ["Google", "Microsoft", "Zoho"],
  },
  {
    name: "Cloud Computing",
    short: "CLOUD",
    category: "Infrastructure",
    description: "Using internet-based servers to store data, run applications and deliver computing services.",
    tools: ["AWS", "Microsoft Azure", "Google Cloud"],
    companies: ["Amazon", "Microsoft", "Google"],
  },
  {
    name: "Cybersecurity",
    short: "SEC",
    category: "Security",
    description: "Protecting computers, networks, applications and information from digital attacks.",
    tools: ["Kali Linux", "Wireshark", "Nmap", "SIEM"],
    companies: ["IBM", "Microsoft", "Cisco"],
  },
  {
    name: "Data Science",
    short: "DATA",
    category: "Data",
    description: "Finding useful insights and patterns from data using statistics and programming.",
    tools: ["Python", "R", "SQL", "Power BI"],
    companies: ["IBM", "Google", "Microsoft"],
  },
  {
    name: "Mobile App Development",
    short: "APP",
    category: "Development",
    description: "Creating applications for smartphones and tablets.",
    tools: ["Flutter", "React Native", "Kotlin", "Swift"],
    companies: ["Google", "Apple", "Zoho"],
  },
  {
    name: "Internet of Things",
    short: "IoT",
    category: "Emerging Tech",
    description: "Connecting physical devices to the internet so they can collect and exchange data.",
    tools: ["Arduino", "Raspberry Pi", "MQTT"],
    companies: ["Cisco", "IBM", "Microsoft"],
  },
  {
    name: "Blockchain",
    short: "BLOCK",
    category: "Emerging Tech",
    description: "A distributed digital ledger used to record transactions securely and transparently.",
    tools: ["Solidity", "Ethereum", "Hyperledger"],
    companies: ["IBM", "Microsoft", "Oracle"],
  },
];

const categories = [
  "All",
  "Development",
  "Emerging Tech",
  "Infrastructure",
  "Security",
  "Data",
];

export default function Technologies() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTechnologies = technologies.filter((tech) => {
    const matchesCategory =
      activeCategory === "All" || tech.category === activeCategory;

    const text = [
      tech.name,
      tech.description,
      tech.category,
      ...tech.tools,
      ...tech.companies,
    ].join(" ").toLowerCase();

    return matchesCategory && text.includes(search.toLowerCase());
  });

  return (
    <div className="technology-page">
      <nav className="tech-navbar">
        <Link to="/" className="tech-logo">INFO<span>SOFT</span></Link>

        <div className="tech-nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/technologies" className="active">Technologies</Link>
          <Link to="/locations">Locations</Link>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
        </div>

        <div className="tech-nav-auth">
          <Link to="/login">Login</Link>
          <Link to="/signup" className="tech-signup">Sign Up</Link>
        </div>
      </nav>

      <header className="tech-hero">
        <p className="tech-eyebrow">TECHNOLOGY DIRECTORY</p>
        <h1>Explore the Technologies<br /><span>Shaping Our Future.</span></h1>
        <p>
          Understand modern technologies, discover popular tools,
          and find the companies working with them.
        </p>

        <div className="tech-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search technologies, tools or companies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      <main className="tech-content">
        <section className="tech-section-heading">
          <div>
            <p className="tech-eyebrow">DISCOVER AND LEARN</p>
            <h2>Technology Categories</h2>
            <p>Explore different fields in the software industry.</p>
          </div>
          <span className="tech-count">
            {filteredTechnologies.length} Technologies
          </span>
        </section>

        <div className="tech-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "selected" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <section className="tech-grid">
          {filteredTechnologies.map((tech) => (
            <article className="tech-card" key={tech.name}>
              <div className="tech-card-top">
                <div className="tech-symbol">{tech.short}</div>
                <span className="tech-category">{tech.category}</span>
              </div>

              <h3>{tech.name}</h3>
              <p className="tech-description">{tech.description}</p>

              <div className="tech-detail">
                <h4>Popular Tools</h4>
                <div className="tech-tags">
                  {tech.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>

              <div className="tech-detail">
                <h4>Companies in this field</h4>
                <p className="tech-company-names">
                  {tech.companies.join(" · ")}
                </p>
              </div>

              <Link
                to={`/explore?technology=${encodeURIComponent(tech.name)}`}
                className="tech-explore-link"
              >
                Explore companies <span>↗</span>
              </Link>
            </article>
          ))}
        </section>

        {filteredTechnologies.length === 0 && (
          <div className="tech-empty">
            <h3>No technologies found</h3>
            <p>Try another technology, tool or category.</p>
          </div>
        )}

        <section className="tech-bottom-banner">
          <div>
            <p className="tech-eyebrow">TAKE THE NEXT STEP</p>
            <h2>Discover companies behind the technology.</h2>
            <p>Explore software companies and learn about their work.</p>
          </div>
          <Link to="/explore">Explore Companies ↗</Link>
        </section>
      </main>

      <footer className="tech-footer">
        <Link to="/" className="tech-logo">INFO<span>SOFT</span></Link>
        <p>Your gateway to the software company world.</p>
        <span>© 2026 INFOSOFT. All rights reserved.</span>
      </footer>
    </div>
  );
}
