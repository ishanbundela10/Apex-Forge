import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Gauge, Wrench } from 'lucide-react';
import './RevWidget.css';

const RevWidget = () => {
  const [isRevving, setIsRevving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const audioRef = useRef(null);

  // Automatically detect whenever any modal is mounted or open in the DOM
  useEffect(() => {
    const modalSelectors = [
      '.modal-overlay',
      '.modal',
      '.summary-modal',
      'dialog[open]',
      '[role="dialog"]',
      '[data-modal]',
      '.dialog-overlay',
      '.popup-overlay'
    ].join(', ');

    const checkIfModalOpen = () => {
      const modal = document.querySelector(modalSelectors);
      setIsModalOpen(!!modal);
    };

    // Initial check on mount
    checkIfModalOpen();

    // Observe DOM mutations to detect dynamically opened/closed modals
    const observer = new MutationObserver(() => {
      checkIfModalOpen();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'open', 'style', 'hidden']
    });

    // Also support custom window events if dispatched
    const handleModalOpen = () => setIsModalOpen(true);
    const handleModalClose = () => checkIfModalOpen();

    window.addEventListener('modal:open', handleModalOpen);
    window.addEventListener('modal:close', handleModalClose);

    return () => {
      observer.disconnect();
      window.removeEventListener('modal:open', handleModalOpen);
      window.removeEventListener('modal:close', handleModalClose);
    };
  }, []);

  // Pause engine audio if a modal opens while revving
  useEffect(() => {
    if (isModalOpen && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsRevving(false);
    }
  }, [isModalOpen]);

  const handleRevEngine = () => {
    if (isRevving || isModalOpen) return; // Prevent revving if already running or if modal is open

    setIsRevving(true);

    // Play the audio
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Reset audio to start
      audioRef.current.play();
    }

    // Stop animation after 8 seconds (match with audio length)
    setTimeout(() => {
      setIsRevving(false);
    }, 8000);
  };

  return (
    <div
      className={`rev-widget-container ${isModalOpen ? 'modal-hidden' : ''}`}
      aria-hidden={isModalOpen}
    >

      {/* 🔊 Hidden Audio Element (V12 Engine Rev Sound) */}
      <audio ref={audioRef} preload="auto">
        <source src="../../public/u_logan-2016-chevrolet-544738.mp3" type="audio/ogg" />
      </audio>

      {/* LEFT SOUND WAVES */}
      <div className={`sound-waves left-waves ${isRevving ? 'active' : ''}`}>
        <span className="bar"></span><span className="bar"></span><span className="bar"></span><span className="bar"></span><span className="bar"></span>
      </div>

      {/* CENTER: SPEEDOMETER REV BUTTON */}
      <button
        className={`speedometer-btn ${isRevving ? 'revving' : ''}`}
        onClick={handleRevEngine}
        title="Rev the Engine!"
      >
        <div className="speedo-bg">
          <Gauge className="speedo-icon" size={28} />
          <span className="rpm-text">REV</span>
        </div>

        {/* The Needle that rotates */}
        <div className="needle-container">
          <div className="needle"></div>
        </div>
      </button>

      {/* RIGHT SOUND WAVES */}
      <div className={`sound-waves right-waves ${isRevving ? 'active' : ''}`}>
        <span className="bar"></span><span className="bar"></span><span className="bar"></span><span className="bar"></span><span className="bar"></span>
      </div>

      {/* RIGHT: BUILDER LINK BUTTON */}
      {/* <Link to="/makedreamcar" className="widget-builder-btn" title="Make Your Dream Car">
        <Wrench size={18} className="builder-icon" />
        <span className="builder-text">BUILDER</span>
      </Link> */}

    </div>
  );
};

export default RevWidget;