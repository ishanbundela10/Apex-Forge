import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Zap, Gauge, Star, Trophy, Sparkles, Flame, Shield, ArrowRight, X } from 'lucide-react';
import Sidebar from '../Components/Sidebar';
import FamousCars from '../Components/Famous';
import VehicleCard from '../Components/VehicleCard'; // Ensure VehicleCard path is correct
import './HomeContent.css';

const IsHome = () => {
  const [cars, setCars] = useState([]);
  const [allCars, setAllCars] = useState([]);
  const [companies, setCompanies] = useState([]);

  // CATEGORY FILTER STATE
  const [activeCategory, setActiveCategory] = useState(null); // null | 'HYPERCAR' | 'JDM' | 'TRACK' | 'CLASSIC'

  const categoryRef = useRef(null);

  // WISHLIST
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // FETCH FAMOUS CARS
  useEffect(() => {
    const fetchFamousCars = async () => {
      try {
        const res = await axios.get('http://localhost:1003/api/cars/famous');
        setCars(res.data || []);
      } catch (err) {
        console.error('Error fetching famous cars:', err);
      }
    };
    fetchFamousCars();
  }, []);

  // FETCH ALL CARS
  useEffect(() => {
    const fetchAllCars = async () => {
      try {
        const res = await axios.get('http://localhost:1003/api/cars');
        setAllCars(res.data || []);
      } catch (err) {
        console.error('Error fetching all cars:', err);
      }
    };
    fetchAllCars();
  }, []);

  // FETCH COMPANIES FOR SIDEBAR
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await axios.get('http://localhost:1003/api/companies');
        setCompanies(res.data || []);
      } catch (err) {
        console.error('Error fetching companies:', err);
      }
    };
    fetchCompanies();
  }, []);

  const toggleWishlist = (car) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => (item._id || item.id) === (car._id || car.id));
      return exists
        ? prev.filter((item) => (item._id || item.id) !== (car._id || car.id))
        : [...prev, car];
    });
  };

  // --- HALL OF FAME STATS ---
  const fastestCar = [...allCars].sort(
    (a, b) => (b.performance?.top_speed_kmh || 0) - (a.performance?.top_speed_kmh || 0)
  )[0];

  const mostPowerfulCar = [...allCars].sort(
    (a, b) => (b.performance?.power_hp || 0) - (a.performance?.power_hp || 0)
  )[0];

  const topRatedCar = [...allCars].sort(
    (a, b) => (b.rating || 0) - (a.rating || 0)
  )[0];

  // --- FILTER CARS BY CATEGORY CLICK ---
  const getCategoryCars = () => {
    if (!activeCategory) return [];

    return allCars.filter((car) => {
      const type = (car.type || '').toLowerCase();
      const country = (car.production?.country || '').toLowerCase();
      const brand = (car.brand || '').toLowerCase();
      const era = (car.era || '').toLowerCase();

      if (activeCategory === 'HYPERCAR') {
        return type.includes('hyper') || (car.performance?.power_hp || 0) >= 800;
      }
      if (activeCategory === 'JDM') {
        return (
          country.includes('japan') ||
          ['nissan', 'toyota', 'honda', 'mazda', 'subaru', 'mitsuoka', 'acura'].includes(brand)
        );
      }
      if (activeCategory === 'TRACK') {
        return type.includes('track') || type.includes('race') || type.includes('gt3') || type.includes('cup');
      }
      if (activeCategory === 'CLASSIC') {
        return (
          type.includes('classic') ||
          ['1950s', '1960s', '1970s', '1980s'].some((e) => era.includes(e)) ||
          (car.production?.start_year && car.production.start_year < 1990)
        );
      }
      return false;
    });
  };

  const handleCategorySelect = (categoryKey) => {
    if (activeCategory === categoryKey) {
      setActiveCategory(null); // Toggle off if clicked again
    } else {
      setActiveCategory(categoryKey);
      setTimeout(() => {
        categoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const categoryCars = getCategoryCars();

  return (
    <div className="maincontent">
      {/* SIDEBAR */}
      <Sidebar companies={companies} />

      {/* RIGHT CONTENT AREA */}
      <div className="home-right-content">
        {/* SECTION 1: FAMOUS CARS MARQUEE */}
        <FamousCars
          cars={cars}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
        />

        {/* SECTION 2: HALL OF FAME */}
        {allCars.length > 0 && (
          <section className="home-section">
            <div className="section-head">
              <h3 className="section-title">
                <Trophy className="text-gold" size={22} /> HALL OF <span className="text-gold">FAME</span>
              </h3>
              <span className="section-sub">Database Leaders</span>
            </div>

            <div className="hall-grid">
              {/* FASTEST CAR */}
              {fastestCar && (
                <Link
                  to={`/brand/${encodeURIComponent(fastestCar.brand)}/${encodeURIComponent(fastestCar.name)}`}
                  className="hall-card"
                >
                  <div className="hall-badge bg-cyan">
                    <Gauge size={14} /> FASTEST
                  </div>
                  <img src={fastestCar.img} alt={fastestCar.name} className="hall-img" />
                  <div className="hall-info">
                    <span className="hall-brand">{fastestCar.brand}</span>
                    <h4 className="hall-name">{fastestCar.name}</h4>
                    <p className="hall-stat">{fastestCar.performance?.top_speed_kmh || 0} KM/H</p>
                  </div>
                </Link>
              )}

              {/* MOST POWERFUL */}
              {mostPowerfulCar && (
                <Link
                  to={`/brand/${encodeURIComponent(mostPowerfulCar.brand)}/${encodeURIComponent(mostPowerfulCar.name)}`}
                  className="hall-card"
                >
                  <div className="hall-badge bg-amber">
                    <Zap size={14} /> MOST POWERFUL
                  </div>
                  <img src={mostPowerfulCar.img} alt={mostPowerfulCar.name} className="hall-img" />
                  <div className="hall-info">
                    <span className="hall-brand">{mostPowerfulCar.brand}</span>
                    <h4 className="hall-name">{mostPowerfulCar.name}</h4>
                    <p className="hall-stat">{mostPowerfulCar.performance?.power_hp || 0} HP</p>
                  </div>
                </Link>
              )}

              {/* TOP RATED */}
              {topRatedCar && (
                <Link
                  to={`/brand/${encodeURIComponent(topRatedCar.brand)}/${encodeURIComponent(topRatedCar.name)}`}
                  className="hall-card"
                >
                  <div className="hall-badge bg-gold">
                    <Star size={14} /> TOP RATED
                  </div>
                  <img src={topRatedCar.img} alt={topRatedCar.name} className="hall-img" />
                  <div className="hall-info">
                    <span className="hall-brand">{topRatedCar.brand}</span>
                    <h4 className="hall-name">{topRatedCar.name}</h4>
                    <p className="hall-stat">★ {topRatedCar.rating || 5} / 5</p>
                  </div>
                </Link>
              )}
            </div>
          </section>
        )}

        {/* SECTION 3: EXPLORE BY CATEGORY */}
        <section className="home-section">
          <div className="section-head">
            <h3 className="section-title">
              <Flame className="text-gold" size={22} /> EXPLORE BY <span className="text-gold">CATEGORY</span>
            </h3>
          </div>

          <div className="category-grid">
            <Link to="/category/hypercars" className="cat-card hypercar">
              <div className="cat-card-overlay">
                <h4>HYPERCARS</h4>
                <p>800+ HP Extreme Speed Beasts</p>
              </div>
            </Link>

            <Link to="/category/jdm" className="cat-card jdm">
              <div className="cat-card-overlay">
                <h4>JDM LEGENDS</h4>
                <p>Japanese Engineering Icons</p>
              </div>
            </Link>

            <Link to="/category/track" className="cat-card track">
              <div className="cat-card-overlay">
                <h4>TRACK WEAPONS</h4>
                <p>Nürburgring Record Holders</p>
              </div>
            </Link>

            <Link to="/category/classic" className="cat-card classic">
              <div className="cat-card-overlay">
                <h4>VINTAGE CLASSICS</h4>
                <p>Historic Collector Masterpieces</p>
              </div>
            </Link>
          </div>
        </section>

        {/* SECTION 4: CATEGORY FILTER RESULTS GRID */}
        {activeCategory && (
          <section className="home-section category-results" ref={categoryRef}>
            <div className="section-head">
              <h3 className="section-title">
                <span className="text-gold">{activeCategory}</span> COLLECTION ({categoryCars.length})
              </h3>
              <button className="close-cat-btn" onClick={() => setActiveCategory(null)}>
                <X size={16} /> Close Filter
              </button>
            </div>

            {categoryCars.length === 0 ? (
              <p className="no-cat-cars">No cars found in this category.</p>
            ) : (
              <div className="category-cars-grid">
                {categoryCars.map((car) => (
                  <VehicleCard
                    key={car._id || car.id}
                    car={car}
                    wishlist={wishlist}
                    toggleWishlist={toggleWishlist}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECTION 5: BUILDER BANNER CTA */}
        <section className="builder-cta-banner">
          <div className="cta-text">
            <Sparkles className="text-gold" size={28} />
            <div>
              <h3>CREATE YOUR CUSTOM SPEC</h3>
              <p>Customize paint, wheels, engine tuning, and packages in 3D studio view.</p>
            </div>
          </div>
          <Link to="/makedreamcar" className="cta-btn">
            OPEN BUILDER <ArrowRight size={18} />
          </Link>
        </section>
      </div>
    </div>
  );
};

export default IsHome;