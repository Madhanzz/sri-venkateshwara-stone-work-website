/*import { useState } from "react";
import { Link, useLocation } from "react-router-dom";


function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  

  function closeMenu() {
    setMenuOpen(false);
  }

  const whatsappLink =
    "https://wa.me/919515483370?text=" +
    encodeURIComponent("Hello, I would like to enquire about your stonework.");
 /* const handleHomeClick = (event) => {
  if (window.location.pathname === "/") {
    event.preventDefault();
    closeMenu();
    navigate("/", { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};*/

 /*const handleHomeClick = (event) => {
  if (window.location.pathname === "/") {
    event.preventDefault();

    window.history.replaceState(null, "", "/");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};
  return (
    <header className="site-header">
     <Link
  className="brand"
  to="/"
  onClick={(event) => {
    closeMenu();
    handleHomeClick(event);
  }}
>
  <img
    className="brand-logo"
    src="/images/company-logo.png"
    alt="Sri Venkateshwara Stone Work logo"
  />
  <span className="brand-name">
    Sri Venkateshwara
    <small>STONE WORK</small>
  </span>
</Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
      <Link to="/" replace onClick={(event) => {
  closeMenu();
  handleHomeClick(event);
}}>
  Home
</Link>
        <Link to="/#collection" replace onClick={closeMenu}>Our work</Link>
        <Link to="/#shop" replace onClick={closeMenu}>Shop</Link>
        <Link to="/#story" replace onClick={closeMenu}>About us</Link>
        <Link to="/#contact" replace onClick={closeMenu}>Contact</Link>
      </nav>

      <a
        className="header-cta"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
      >
        Enquire <span>↗</span>
      </a>
    </header>
  );
}

export default SiteHeader;
*/


import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // From Home, keep section visits in browser history.
  // From a detail page, replace that detail entry with the chosen main section.
  const replaceCurrentPage = pathname !== "/";

  function closeMenu() {
    setMenuOpen(false);
  }

  const whatsappLink =
    "https://wa.me/919515483370?text=" +
    encodeURIComponent("Hello, I would like to enquire about your stonework.");

  function handleHomeClick(event) {
    if (pathname === "/") {
      event.preventDefault();
      closeMenu();

      // Clear a section hash through React Router so its location stays in sync.
      if (hash) {
        navigate("/", { replace: false });
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <header className="site-header">
      <Link
        className="brand"
        to="/"
        replace={replaceCurrentPage}
        onClick={(event) => {
          closeMenu();
          handleHomeClick(event);
        }}
      >
        <img
          className="brand-logo"
          src="/images/company-logo.png"
          alt="Sri Venkateshwara Stone Work logo"
        />
        <span className="brand-name">
          Sri Venkateshwara
          <small>STONE WORK</small>
        </span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <Link
          to="/"
          replace={replaceCurrentPage}
          onClick={(event) => {
            closeMenu();
            handleHomeClick(event);
          }}
        >
          Home
        </Link>

        <Link
          to="/#collection"
          replace={replaceCurrentPage}
          onClick={closeMenu}
        >
          Our work
        </Link>

        <Link
          to="/#shop"
          replace={replaceCurrentPage}
          onClick={closeMenu}
        >
          Shop
        </Link>

        <Link
          to="/#story"
          replace={replaceCurrentPage}
          onClick={closeMenu}
        >
          About us
        </Link>

        <Link
          to="/#contact"
          replace={replaceCurrentPage}
          onClick={closeMenu}
        >
          Contact
        </Link>
      </nav>

      <a
        className="header-cta"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
      >
        Enquire <span>↗</span>
      </a>
    </header>
  );
}

export default SiteHeader;