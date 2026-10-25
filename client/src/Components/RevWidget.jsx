import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Gauge, Car, Bike, Volume2, Sparkles } from 'lucide-react';
import './RevWidget.css';

const RevWidget = () => {
  const [isRevving, setIsRevving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [vehicleMode, setVehicleMode] = useState('car'); // 'car' | 'bike'

  const audioRef = useRef(null);
  const bikeAudioCtxRef = useRef(null);
  const location = useLocation();

  // If user navigates to /bikes, auto-suggest bike mode
  useEffect(() => {
    if (location.pathname.startsWith('/bikes')) {
      setVehicleMode('bike');
    }
  }, [location.pathname]);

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

  // Stop audio immediately if modal opens or widget unmounts
  const stopAllAudio = () => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    if (bikeAudioCtxRef.current) {
      try {
        bikeAudioCtxRef.current.close();
      } catch (e) {}
      bikeAudioCtxRef.current = null;
    }
    setIsRevving(false);
  };

  useEffect(() => {
    if (isModalOpen) {
      stopAllAudio();
    }
  }, [isModalOpen]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  // Web Audio API Synthesizer for 14,000+ RPM Superbike Scream
  const triggerSuperbikeAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      bikeAudioCtxRef.current = ctx;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gainNode = ctx.createGain();

      osc1.type = 'sawtooth';
      osc2.type = 'sawtooth';
      subOsc.type = 'triangle';

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, ctx.currentTime);

      osc1.detune.setValueAtTime(-8, ctx.currentTime);
      osc2.detune.setValueAtTime(+8, ctx.currentTime);

      const now = ctx.currentTime;

      // 1. Idle (~1,500 RPM)
      osc1.frequency.setValueAtTime(150, now);
      osc2.frequency.setValueAtTime(152, now);
      subOsc.frequency.setValueAtTime(75, now);

      // 2. First quick blip (to 6,000 RPM)
      osc1.frequency.exponentialRampToValueAtTime(520, now + 0.4);
      osc2.frequency.exponentialRampToValueAtTime(526, now + 0.4);
      osc1.frequency.exponentialRampToValueAtTime(260, now + 0.7);
      osc2.frequency.exponentialRampToValueAtTime(264, now + 0.7);

      // 3. Second punchy blip (to 9,000 RPM)
      osc1.frequency.exponentialRampToValueAtTime(780, now + 1.1);
      osc2.frequency.exponentialRampToValueAtTime(788, now + 1.1);
      osc1.frequency.exponentialRampToValueAtTime(320, now + 1.5);
      osc2.frequency.exponentialRampToValueAtTime(325, now + 1.5);

      // 4. FULL THROTTLE TO 15,500 RPM REDLINE!
      osc1.frequency.exponentialRampToValueAtTime(1380, now + 2.7);
      osc2.frequency.exponentialRampToValueAtTime(1392, now + 2.7);
      filter.frequency.exponentialRampToValueAtTime(4800, now + 2.7);

      // Limiter bounce at redline
      osc1.frequency.setValueAtTime(1380, now + 2.9);
      osc1.frequency.setValueAtTime(1320, now + 3.0);
      osc1.frequency.setValueAtTime(1380, now + 3.1);
      osc1.frequency.setValueAtTime(1310, now + 3.2);
      osc1.frequency.setValueAtTime(1380, now + 3.3);

      // 5. Deceleration and overrun
      osc1.frequency.exponentialRampToValueAtTime(160, now + 4.8);
      osc2.frequency.exponentialRampToValueAtTime(163, now + 4.8);
      filter.frequency.exponentialRampToValueAtTime(900, now + 4.8);

      // Volume curve
      gainNode.gain.setValueAtTime(0.01, now);
      gainNode.gain.linearRampToValueAtTime(0.24, now + 0.2);
      gainNode.gain.linearRampToValueAtTime(0.32, now + 2.6);
      gainNode.gain.linearRampToValueAtTime(0.001, now + 5.1);

      osc1.connect(filter);
      osc2.connect(filter);
      subOsc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      subOsc.start(now);

      osc1.stop(now + 5.2);
      osc2.stop(now + 5.2);
      subOsc.stop(now + 5.2);
    } catch (e) {
      console.error('Superbike audio error:', e);
    }
  };

  const handleRevEngine = () => {
    if (isRevving || isModalOpen) return;

    setIsRevving(true);

    if (vehicleMode === 'bike') {
      // Superbike 15k RPM sound
      triggerSuperbikeAudio();
      setTimeout(() => {
        setIsRevving(false);
      }, 5200);
    } else {
      // Car V8/V12 sound
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {
          // If browser blocks autoplay, fallback smoothly
        });
      }
      setTimeout(() => {
        setIsRevving(false);
      }, 8000);
    }
  };

  return (
    <div
      className={`rev-widget-container ${isModalOpen ? 'modal-hidden' : ''} ${vehicleMode === 'bike' ? 'mode-bike' : 'mode-car'}`}
      aria-hidden={isModalOpen}
    >
      {/* 🔊 Hidden Audio Element (Car V8/V12 Engine Rev) */}
      <audio ref={audioRef} preload="auto">
        <source src="/u_logan-2016-chevrolet-544738.mp3" type="audio/mpeg" />
      </audio>

      {/* MODE TOGGLE PILL (CAR ⇄ BIKE) */}
      <div className="rev-mode-switch" title="Toggle between Supercar and Superbike RPM revving">
        <button
          className={`rev-mode-btn ${vehicleMode === 'car' ? 'active' : ''}`}
          onClick={() => {
            if (isRevving) stopAllAudio();
            setVehicleMode('car');
          }}
          type="button"
        >
          <Car size={13} />
          <span>V8</span>
        </button>
        <button
          className={`rev-mode-btn ${vehicleMode === 'bike' ? 'active' : ''}`}
          onClick={() => {
            if (isRevving) stopAllAudio();
            setVehicleMode('bike');
          }}
          type="button"
        >
          <Bike size={13} />
          <span>MOTO</span>
        </button>
      </div>

      {/* LEFT SOUND WAVES */}
      <div className={`sound-waves left-waves ${isRevving ? 'active' : ''}`}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* CENTER: SPEEDOMETER / TACHOMETER REV BUTTON */}
      <button
        className={`speedometer-btn ${isRevving ? (vehicleMode === 'bike' ? 'bike-revving' : 'revving') : ''}`}
        onClick={handleRevEngine}
        title={vehicleMode === 'bike' ? 'Rev Superbike (16,000 RPM)!' : 'Rev Supercar Engine!'}
      >
        <div className="speedo-bg">
          {vehicleMode === 'bike' ? (
            <Bike className="speedo-icon text-amber-400" size={24} />
          ) : (
            <Gauge className="speedo-icon" size={26} />
          )}
          <span className="rpm-text">{vehicleMode === 'bike' ? '16K' : 'REV'}</span>
        </div>

        {/* Tachometer Needle */}
        <div className={`needle-container ${vehicleMode === 'bike' ? 'bike-needle' : ''}`}>
          <div className="needle"></div>
        </div>
      </button>

      {/* RIGHT SOUND WAVES */}
      <div className={`sound-waves right-waves ${isRevving ? 'active' : ''}`}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </div>
  );
};

export default RevWidget;