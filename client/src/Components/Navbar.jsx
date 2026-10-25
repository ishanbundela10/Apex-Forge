import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Car, Zap, Gauge, ChevronRight } from 'lucide-react';
import axios from 'axios';
import './Navbar.css';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // LIVE SEARCH STATES
  const [allCars, setAllCars] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const lastScrollY = useRef(0);
  const searchContainerRef = useRef(null);
  const navigate = useNavigate();

  // 1. FETCH ALL CARS ONCE FOR INSTANT LIVE SEARCH
  useEffect(() => {
    const fetchCarsForSearch = async () => {
      try {
        const res = await axios.get('http://localhost:1003/api/cars');
        setAllCars(res.data || []);
      } catch (err) {
        console.error('Navbar search fetch error:', err);
      }
    };
    fetchCarsForSearch();
  }, []);

  // 2. FILTER CARS AS USER TYPES
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length >= 2) {
      const matches = allCars.filter(
        (car) =>
          car.name?.toLowerCase().includes(q) ||
          car.brand?.toLowerCase().includes(q) ||
          car.type?.toLowerCase().includes(q)
      )

      setSearchResults(matches);
      setShowDropdown(true);
    } else {
      setSearchResults([]);
      setShowDropdown(false);
    }
  }, [searchQuery, allCars]);

  // 3. CLOSE DROPDOWN WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 4. SCROLL LISTENER FOR NAVBAR HIDE/SHOW
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
        setIsMobileMenuOpen(false);
        setShowDropdown(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectCar = (car) => {
    setShowDropdown(false);
    setSearchQuery('');
    setIsMobileMenuOpen(false);
    navigate(`/brand/${encodeURIComponent(car.brand)}/${encodeURIComponent(car.name)}`);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowDropdown(false);
      navigate(`/category/hypercars`); // Or redirect to a search page
    }
  };

  return (
    <nav className={`navbar ${isVisible ? 'navbar-visible' : 'navbar-hidden'}`}>
      <div className="navbar-container">
        {/* LOGO */}
        <NavLink to="/" className="navbar-logo">
          <Car className="logo-icon" size={24} />
          <span className="logo-text">Vehi<span className="gold-text font-bold">Check</span></span>
        </NavLink>

        {/* SEARCH BAR WITH LIVE AUTOCOMPLETE DROPDOWN */}
        <div className="navbar-search-wrapper" ref={searchContainerRef}>
          <form onSubmit={handleFormSubmit} className="navbar-search">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              className="search-input"
              placeholder="Search make, model, or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery.trim().length >= 2 && setShowDropdown(true)}
            />
            {searchQuery && (
              <button type="button" className="clear-search-btn" onClick={() => setSearchQuery('')}>
                <X size={14} />
              </button>
            )}
          </form>

          {/* LIVE DROPDOWN RESULTS */}
          {showDropdown && (
            <div className="search-dropdown shadow-2xl">
              {searchResults.length > 0 ? (
                <>
                  <div className="dropdown-header">MATCHING VEHICLES</div>
                  {searchResults.map((car) => (
                    <div
                      key={car._id || car.id}
                      className="dropdown-item"
                      onClick={() => handleSelectCar(car)}
                    >
                      <img
                        src={car.img}
                        alt={car.name}
                        className="dropdown-img"
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/80x50?text=Car';
                        }}
                      />
                      <div className="dropdown-info">
                        <span className="dropdown-brand">{car.brand}</span>
                        <h4 className="dropdown-title">{car.name}</h4>
                        <div className="dropdown-specs">
                          <span><Zap size={10} /> {car.performance?.power_hp || '--'} HP</span>
                          <span><Gauge size={10} /> {car.performance?.top_speed_kmh || '--'} KM/H</span>
                        </div>
                      </div>
                      <ChevronRight size={16} className="dropdown-arrow" />
                    </div>
                  ))}
                </>
              ) : (
                <div className="dropdown-no-results">
                  No cars found matching "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>

        {/* DESKTOP NAV LINKS */}
        <ul className="nav-menu">
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              HOME
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/bikes" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              BIKES
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/makedreamcar" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              BUILDER
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              ABOUT
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              CONTACT
            </NavLink>
          </li>
        </ul>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          className="mobile-toggle-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <ul className="mobile-nav-list">
            <li>
              <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink to="/bikes" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                BIKES
              </NavLink>
            </li>
            <li>
              <NavLink to="/makedreamcar" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                DREAM BUILDER
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                ABOUT
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                CONTACT
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;