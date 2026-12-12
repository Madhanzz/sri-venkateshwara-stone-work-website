import { useEffect, useState } from "react";
import { useRef } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation,useNavigate, useNavigationType } from "react-router-dom";
import WorkCollection from "./pages/WorkCollection";
import WorkDetail from "./pages/WorkDetail";
import OnlineOrders from "./pages/OnlineOrders";
import SiteHeader from "./components/SiteHeader";
import HeroCarousel from "./components/HeroCarousel";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
function ScrollToHash() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const checkedFirstLoad = useRef(false);
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!checkedFirstLoad.current) {
      checkedFirstLoad.current = true;

      const navigation = performance.getEntriesByType("navigation")[0];

      if (navigation?.type === "reload") {
        //window.history.scrollRestoration = "manual";

        if (hash) {
          navigate(pathname, { replace: true });
        }

        requestAnimationFrame(() => {
          requestAnimationFrame(() => window.scrollTo(0, 0));
        });

        return;
      }
    }

    // if (!hash) {
    //   if (pathname === "/") window.scrollTo(0, 0);
    //   return;
    // }
    if (!hash) {
  // Scroll to Home's top for link navigation, but let browser Back
  // restore the previous scroll position.
  if (pathname === "/" && navigationType !== "POP") {
    window.scrollTo(0, 0);
  }
  return;
}

    const timer = window.setTimeout(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;

      const headerHeight =
        document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;

      window.scrollTo(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerHeight + 30
      );
    }, 100);

    return () => window.clearTimeout(timer);
  }, [pathname, hash, navigate, navigationType]);

  return null;
}

/*

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  const checkedFirstLoad = useRef(false);

  useEffect(() => {
    // On a browser refresh, remove a section hash and start at Home
    if (!checkedFirstLoad.current) {
      checkedFirstLoad.current = true;

      const navigation = performance.getEntriesByType("navigation")[0];

      if (navigation?.type === "reload" && hash) {
        window.history.replaceState(null, "", pathname);
        window.scrollTo(0, 0);
        return;
      }
    }

    // Keep normal section-link scrolling working
    if (hash) {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
}/*
/*
function ScrollToHash() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const checkedFirstLoad = useRef(false);

  useEffect(() => {
    if (!checkedFirstLoad.current) {
      checkedFirstLoad.current = true;
      const navigation = performance.getEntriesByType("navigation")[0];

      if (navigation?.type === "reload" && hash) {
        navigate(pathname, { replace: true });
        window.scrollTo(0, 0);
        return;
      }
    }

    if (!hash) {
      if (pathname === "/") window.scrollTo(0, 0);
      return;
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;

      const headerHeight =
        document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;

      window.scrollTo(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 12
      );
    }, 100);

    return () => window.clearTimeout(timer);
  }, [pathname, hash, navigate]);

  return null;
}*/
function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappLink =
    "https://wa.me/919515483370?text=" +
    encodeURIComponent("Hello, I would like to enquire about your stonework.");

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>


      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> A legacy carved in stone
            </p>

            <h1>
              Stonework with
              <br />
              <em>a soul.</em>
            </h1>

            <p className="hero-description">
              From peaceful garden benches to timeless architectural details,
              we shape natural stone into work that belongs for generations.
            </p>

           <div className="hero-actions">
  <a className="button button-dark" href="#collection">
    Explore our work <span>↓</span>
  </a>
  <a className="quiet-link" href="#story">
     About us <span>↗</span>
  </a>
</div>

            <div className="hero-note">
              <span className="note-line" />
              Thoughtfully made. Naturally enduring.
            </div>
          </div>

          <HeroCarousel />
        </section>

        <div className="qualities">
          <span><i>✳</i> Natural stone</span>
          <span><i>✳</i> Skilled hands</span>
          <span><i>✳</i> Made to order</span>
          <span><i>✳</i> Made to last</span>
        </div>
         
        <WorkCollection />

<div className="section-divider">
  <span>✳</span>
</div>

<OnlineOrders />

<div className="section-divider">
  <span>✳</span>
</div>

        <section className="story section-wrap" id="story">
          <div className="story-index">
  <span>✳ ABOUT US</span> 
 
</div>

<div className="story-copy">
  <p className="eyebrow">
    <span /> Sri Venkateshwara Stone Work
  </p>

  <h2>
    Natural stone,
    <br />
    shaped with <em>care.</em>
  </h2>

  <p>
    We create stone pieces for gardens, homes and sacred spaces. From everyday
    stone grinders to custom architectural work, each piece is shaped to suit
    its purpose and setting.
  </p>

  <a className="button button-dark" href="#collection">
    Explore our work <span>↑</span>
  </a>
</div>

<div className="story-stone">
  <img
    className="story-photo"
    src="/images/about-us.jpeg"
    alt="Stonework by Sri Venkateshwara Stone Work"
  />

</div>
        </section>

        <section className="contact-band" id="contact">
          <p className="eyebrow">
            <span /> Your idea, brought to life
          </p>

          <div className="contact-row">
            <h2>
              Let’s make something
              <br />
              <em>meaningful.</em>
            </h2>

            <a
              className="button button-dark"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              Start a conversation <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer footer-updated">
  <div className="footer-details">
    <Link className="brand footer-brand" to="/">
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

    <p className="footer-tagline">Stone shaped with care, made to last.</p>

    <div className="footer-contact-list">
      <a href="https://wa.me/919515483370" target="_blank" rel="noreferrer">
        WhatsApp: +91 95154 83370
      </a>
      <a href="mailto:thestonebuzz@gmail.com">thestonebuzz@gmail.com</a>
      <span>Kuppam, Chittoor District, Andhra Pradesh, India</span>
    </div>
  </div>
 <a
  className="footer-map"
  href="https://maps.app.goo.gl/gWPWwm9348bNP8xcA"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Open our location in Google Maps"
>
  <div className="footer-map-image">
    <img
      src="/images/company-map.webp"
      alt="Map showing our company location"
    />
  </div>

  <div className="footer-map-caption">
    View our location in Google Maps ↗
  </div>
</a>

 
  <div className="footer-socials">
 <a className="social-icon instagram" href="https://www.instagram.com/sri_venkateshwara_stone_work/" target="_blank" rel="noreferrer" aria-label="Instagram">
  <FaInstagram />
</a>

<a className="social-icon facebook" href="https://www.facebook.com/Sri-Venkateshwara-Stone-Works-Kuppam-61555398340105/" target="_blank" rel="noreferrer" aria-label="Facebook">
  <FaFacebookF />
</a>

<a className="social-icon youtube" href="https://www.youtube.com/@Sri_Venkateshwara_Stone_Works" target="_blank" rel="noreferrer" aria-label="YouTube">
  <FaYoutube />
</a>

<a className="social-icon whatsapp" href="https://wa.me/919515483370" target="_blank" rel="noreferrer" aria-label="WhatsApp">
  <FaWhatsapp />
</a>
</div>
 <small className="footer-copyright">
    © {new Date().getFullYear()} Sri Venkateshwara Stone Work
  </small>
</footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
    <ScrollToHash />
    <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/:slug" element={<WorkDetail />} />
        <Route path="/shop/:category" element={<OnlineOrders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;