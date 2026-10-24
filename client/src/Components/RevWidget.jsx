import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Gauge, Wrench } from 'lucide-react';
import './RevWidget.css';

const RevWidget = () => {
  const [isRevving, setIsRevving] = useState(false);
  const audioRef = useRef(null);

  const handleRevEngine = () => {
    if (isRevving) return; // Prevent spam clicking
    
    setIsRevving(true);
    
    // Play the audio
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Reset audio to start
      audioRef.current.play();
    }

    // Stop animation after 3 seconds (match with audio length)
    setTimeout(() => {
      setIsRevving(false);
    }, 5000);
  };

  return (
    <div className="rev-widget-container">
      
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