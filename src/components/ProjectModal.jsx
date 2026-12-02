
import {
  useState,
  useEffect
} from "react";

import {
  motion
} from "motion/react";

import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Code2
} from "lucide-react";

function ProjectModal({ project, onClose }) {
  const [currentImage, setCurrentImage] = useState(0);

  const images = project.images || [];

  // Reset slide saat project berubah
  useEffect(() => {
    setCurrentImage(0);
  }, [project]);

  // Next slide
  const nextImage = () => {
    setCurrentImage(
      (prev) => (prev + 1) % images.length
    );
  };

  // Previous slide
  const prevImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight" && images.length > 1) {
        nextImage();
      }

      if (event.key === "ArrowLeft" && images.length > 1) {
        prevImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >

      <motion.div
        className="project-modal"

        initial={{
          opacity: 0,
          scale: 0.9,
          y: 20
        }}

        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}

        exit={{
          opacity: 0,
          scale: 0.9,
          y: 20
        }}

        transition={{ duration: 0.25 }}

        onClick={(event) => event.stopPropagation()}
      >

        {/* CLOSE BUTTON */}
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={22} />
        </button>

        {/* CATEGORY */}
        <p className="eyebrow modal-category">
          {project.category}
        </p>

        {/* =================================
             IMAGE SLIDER
        ================================= */}

        {images.length > 0 && (
          <div className="project-gallery">

            <div className="gallery-image-container">

              <img
                src={images[currentImage]}
                alt={`${project.title} screenshot ${currentImage + 1}`}
                className="gallery-image"
              />

              {/* PREVIOUS */}
              {images.length > 1 && (
                <button
                  className="gallery-button gallery-prev"
                  onClick={prevImage}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              {/* NEXT */}
              {images.length > 1 && (
                <button
                  className="gallery-button gallery-next"
                  onClick={nextImage}
                  aria-label="Next image"
                >
                  <ChevronRight size={22} />
                </button>
              )}

              {/* COUNTER */}
              {images.length > 1 && (
                <div className="gallery-counter">
                  {currentImage + 1} / {images.length}
                </div>
              )}

            </div>

            {/* INDICATORS */}
            {images.length > 1 && (
              <div className="gallery-indicators">

                {images.map((image, index) => (
                  <button
                    key={index}
                    className={`gallery-dot ${
                      currentImage === index
                        ? "active"
                        : ""
                    }`}
                    onClick={() => setCurrentImage(index)}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}

              </div>
            )}

          </div>
        )}

        {/* =================================
             PROJECT INFORMATION
        ================================= */}

        <div className="modal-content">

          <h2 className="modal-title">
            {project.title}
          </h2>

          <p className="modal-description">
            {project.details || project.description}
          </p>

          {/* TECH STACK */}
          <div className="modal-tags">
            {project.tech?.map((tech) => (
              <span key={tech}>
                {tech}
              </span>
            ))}
          </div>

          {/* GITHUB */}
          {project.github && (
            <a
              className="modal-action"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 size={18} />
              GitHub
              <ArrowUpRight size={18} />
            </a>
          )}

          {/* PROTOTYPE */}
          {project.prototype && (
            <a
              className="modal-action"
              href={project.prototype}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 size={18} />
              Prototype
              <ArrowUpRight size={18} />
            </a>
          )}

        </div>

      </motion.div>
    </motion.div>
  );
}

export default ProjectModal;
