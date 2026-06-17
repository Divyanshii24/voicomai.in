import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/technology", label: "Architecture" },
  { to: "/solutions", label: "Solutions" },
  { to: "/blogs", label: "Blogs" },        // ✅ Added Blog
  { to: "/contact", label: "Early Access" },
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="site-shell">

      <header className="site-header">

        <Link 
          className="brand" 
          to="/" 
          onClick={() => setOpen(false)}
        >
          <img src="/assets/logo.png" alt="Voicom AI" />
          <span>VOICOM AI</span>
        </Link>


        <button
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>


        <nav className={open ? "main-nav is-open" : "main-nav"}>

          {links.map((link) => (

            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              {link.label}
            </NavLink>

          ))}

        </nav>


        <Link 
          className="button button-small header-cta" 
          to="/contact"
        >
          Request Access 
          <ArrowUpRight size={15} />
        </Link>


      </header>


      <main>
        {children}
      </main>



      <footer className="site-footer">

        <div className="footer-top">


          <div>

            <Link 
              className="brand footer-brand" 
              to="/"
            >

              <img 
                src="/assets/logo.png" 
                alt="Voicom AI" 
              />

              <span>VOICOM AI</span>

            </Link>


            <p>
              Sovereign AI infrastructure and custom model 
              engineering for the enterprise.
            </p>


          </div>



          <div>

            <span className="footer-label">
              Sitemap
            </span>


            {links.map((link)=>(

              <Link 
                key={link.to} 
                to={link.to}
              >
                {link.label}
              </Link>

            ))}


          </div>




          <div>

            <span className="footer-label">
              Secure Channel
            </span>


            <a href="mailto:intelligence@voicom.ai">
              intelligence@voicom.ai
            </a>


            <span>
              IIT-BHU Backed R&amp;D Center
            </span>


            <span>
              Sovereign infrastructure deployment
            </span>


          </div>


        </div>



        <div className="footer-bottom">

          <span>
            (C) 2026 Voicom AI
          </span>


          <span>
            Sovereign AI infrastructure for the next decade.
          </span>


          <strong>
            IIT-BACKED RESEARCH
          </strong>


        </div>


      </footer>

    </div>
  );
}