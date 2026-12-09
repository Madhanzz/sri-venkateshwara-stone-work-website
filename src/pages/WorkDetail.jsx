import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { workItems } from "../data/work";
import "./WorkDetail.css";

function WorkDetail() {
  const { slug } = useParams();
  useEffect(() => {
  window.scrollTo(0, 0);
}, [slug]);
  const work = workItems.find((item) => item.slug === slug);
  const images = work?.images ?? [];

  const [activeImage, setActiveImage] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const touchStartX = useRef(null);

  function showPreviousImage() {
    setActiveImage((current) => (current - 1 + images.length) % images.length);
  }

  function showNextImage() {
    setActiveImage((current) => (current + 1) % images.length);
  }

  useEffect(() => {
    if (!viewerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") setViewerOpen(false);

      if (images.length > 1 && event.key === "ArrowLeft") {
        setActiveImage((current) => (current - 1 + images.length) % images.length);
      }

      if (images.length > 1 && event.key === "ArrowRight") {
        setActiveImage((current) => (current + 1) % images.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [viewerOpen, images.length]);

  if (!work) {
    return (
      <main className="work-not-found">
        <p>We couldn’t find that collection item.</p>
        <Link to="/">Back to our work</Link>
      </main>
    );
  }

  const enquiryLink =
    "https://wa.me/919515483370?text=" +
    encodeURIComponent(`Hello, I’m interested in ${work.name}.`);

  function handleSwipeEnd(event) {
    if (touchStartX.current === null || images.length < 2) return;

    const touchEndX = event.changedTouches[0].clientX;
    const distance = touchEndX - touchStartX.current;

    if (Math.abs(distance) > 50) {
      if (distance > 0) showPreviousImage();
      else showNextImage();
    }

    touchStartX.current = null;
  }

  return (
    <main className="work-detail">
      <div className="work-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <a href="/#collection">Our work</a>
        <span>/</span>
        <span>{work.name}</span>
      </div>

      <section className="work-detail-heading">
        <div>
          <p className="eyebrow">
            <span /> {work.category}
          </p>
          <h1>{work.name}</h1>
        </div>

        <a
          className="detail-enquiry-link"
          href={enquiryLink}
          target="_blank"
          rel="noreferrer"
        >
          Planning something similar? <span>Enquire ↗</span>
        </a>
      </section>

      {images.length > 0 ? (
        <section className="work-gallery" aria-label={`${work.name} photos`}>
          <div className="work-thumbnails">
            {images.map((image, index) => (
              <button
                type="button"
                className={
                  activeImage === index
                    ? "work-thumbnail active"
                    : "work-thumbnail"
                }
                key={image}
                onClick={() => {
                  setActiveImage(index);
                  setViewerOpen(true);
                }}
                aria-label={`Open photo ${index + 1} of ${work.name}`}
              >
                <img
                  src={image}
                  alt={`${work.name} — photo ${index + 1}`}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span className="thumbnail-count">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <p className="work-gallery-empty">Photos for this work will be added soon.</p>
      )}

      <div className="work-enquiry">
        <p>Planning something similar? Tell us about your project.</p>
        <a href={enquiryLink} target="_blank" rel="noreferrer">
          Enquire about {work.name} <span>↗</span>
        </a>
      </div>

      {viewerOpen && (
        <div
          className="photo-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`${work.name} photo viewer`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setViewerOpen(false);
          }}
        >
          <button
            type="button"
            className="viewer-close"
            onClick={() => setViewerOpen(false)}
            aria-label="Close photo viewer"
          >
            ×
          </button>

          {images.length > 1 && (
            <button
              type="button"
              className="viewer-arrow viewer-previous"
              onClick={showPreviousImage}
              aria-label="Previous photo"
            >
              ‹
            </button>
          )}

          <div
            className="viewer-stage"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={handleSwipeEnd}
          >
            <img
              className="viewer-image"
              src={images[activeImage]}
              alt={`${work.name} — photo ${activeImage + 1}`}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              className="viewer-arrow viewer-next"
              onClick={showNextImage}
              aria-label="Next photo"
            >
              ›
            </button>
          )}

          <div className="viewer-counter">
            {work.name} · {activeImage + 1} / {images.length}
          </div>
        </div>
      )}
    </main>
  );
}

export default WorkDetail;