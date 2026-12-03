import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Award,
  BriefcaseBusiness,
  Code2,
  Handshake,
  House,
  Layers3,
  Menu,
  Send,
  Sparkles,
  UsersRound,
  X,
  Wrench
} from "lucide-react";
import resumeUrl from "../assets/Abhishek Associate Software Engineer.pdf?url";
import "./index.css";
import "../styles.css";
import "../script.js";

const pages = [
  { id: "home", label: "Home", href: "home", Icon: House },
  { id: "certifications", label: "Certifications", href: "certificates", Icon: Award },
  { id: "portfolio", label: "Portfolio", href: "profile", Icon: Layers3 },
  { id: "platforms", label: "Platforms", href: "profiles", Icon: Sparkles },
  { id: "skills", label: "Skills", href: "skills", Icon: Wrench },
  { id: "experience", label: "Experience", href: "experience", Icon: BriefcaseBusiness },
  { id: "projects", label: "Projects", href: "projects", Icon: Code2 },
  { id: "leadership", label: "Leadership", href: "leadership", Icon: UsersRound },
  { id: "collaborations", label: "Collaborations", href: "brands", Icon: Handshake },
  { id: "recruiters", label: "Recruiters", href: "founders", Icon: BriefcaseBusiness },
  { id: "connect", label: "Connect", href: "connect", Icon: Send }
];

const routeByHash = Object.fromEntries(
  pages.flatMap(({ id, href }) => [[id, id], [href, id]])
);

function currentPage() {
  return routeByHash[window.location.hash.slice(1)] || "home";
}

function NavigationLink({ page, activePage, onNavigate }) {
  const { Icon } = page;

  return (
    <a
      className="app-nav-link"
      href={`#${page.id}`}
      aria-current={activePage === page.id ? "page" : undefined}
      onClick={onNavigate}
    >
      <Icon aria-hidden="true" size={12} strokeWidth={1.8} />
      <span>{page.label}</span>
    </a>
  );
}

function PortfolioNavigation() {
  const [activePage, setActivePage] = useState(currentPage);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const syncPage = () => setActivePage(currentPage());
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  useEffect(() => {
    document.querySelector("main")?.setAttribute("data-page", activePage);
  }, [activePage]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="container app-nav-inner flex items-center justify-between gap-5">
      <a className="brand shrink-0" href="#home" aria-label="Abhishek Sharma, home" onClick={closeMenu}>
        <span>Abhishek</span> Sharma
      </a>
      <button
        className="app-nav-toggle shrink-0"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X aria-hidden="true" size={16} /> : <Menu aria-hidden="true" size={16} />}
        <span>{menuOpen ? "Close" : "Menu"}</span>
      </button>
      <div
        className={`app-nav-links flex items-center gap-0 ${menuOpen ? "is-open" : ""}`}
        id="primary-navigation"
        aria-label="Portfolio pages"
      >
        {pages.map((page) => (
          <NavigationLink
            key={page.id}
            page={page}
            activePage={activePage}
            onNavigate={closeMenu}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  useEffect(() => {
    document
      .querySelectorAll('a[href="assets/Abhishek Associate Software Engineer.pdf"]')
      .forEach((link) => {
        link.href = resumeUrl;
      });
  }, []);

  return <PortfolioNavigation />;
}

const navigationRoot = document.getElementById("navigation-root");

if (navigationRoot) {
  const root = createRoot(navigationRoot);
  root.render(<App />);

  if (import.meta.hot) {
    import.meta.hot.dispose(() => root.unmount());
  }
}
