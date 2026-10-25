import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
  Bike,
  Gauge,
  Zap,
  Timer,
  Search,
  SlidersHorizontal,
  Heart,
  Star,
  Shield,
  Layers,
  ChevronRight,
  Flame,
  Award,
  Sparkles,
  X
} from 'lucide-react';
import Sidebar from '../Components/Sidebar';
import { BIKES_DATA } from '../data/bikesData';
import './BikesPage.css';

const CATEGORIES = [
  { id: 'ALL', label: 'All Superbikes' },
  { id: 'HYPERBIKE', label: 'Hyperbike' },
  { id: 'SUPERBIKE', label: 'Superbike' },
  { id: 'TRACK', label: 'Track Weapons' },
  { id: 'NAKED', label: 'Naked / Beast' },
  { id: 'CRUISER', label: 'Power Cruiser' }
];

const BRANDS = [
  'All Brands',
  'Kawasaki',
  'Ducati',
  'BMW',
  'Yamaha',
  'Suzuki',
  'Aprilia',
  'KTM',
  'Triumph',
  'Honda'
];

const BikesPage = () => {
  const [bikes, setBikes] = useState(BIKES_DATA);
  const [companies, setCompanies] = useState([]);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('hp-desc'); // 'hp-desc' | 'speed-desc' | 'accel-asc' | 'rating-desc' | 'price-asc'
  const [selectedBikeForModal, setSelectedBikeForModal] = useState(null);

  // Wishlist in localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('bikes_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('bikes_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  // Fetch from /api/bikes with fallback to BIKES_DATA
  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const res = await axios.get('http://localhost:1003/api/bikes');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setBikes(res.data);
        } else {
          setBikes(BIKES_DATA);
        }
      } catch (err) {
        console.warn('Using client-side superbike dataset:', err.message);
        setBikes(BIKES_DATA);
      }
    };

    const fetchCompanies = async () => {
      try {
        const res = await axios.get('http://localhost:1003/api/companies');
        setCompanies(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.warn('Companies fetch error:', err.message);
      }
    };

    fetchBikes();
    fetchCompanies();
  }, []);

  const toggleWishlist = (bikeId) => {
    setWishlist((prev) =>
      prev.includes(bikeId) ? prev.filter((id) => id !== bikeId) : [...prev, bikeId]
    );
  };

  // Hall of fame leader stats
  const fastestBike = useMemo(
    () => [...bikes].sort((a, b) => (b.performance?.top_speed_kmh || 0) - (a.performance?.top_speed_kmh || 0))[0],
    [bikes]
  );
  const mostPowerfulBike = useMemo(
    () => [...bikes].sort((a, b) => (b.performance?.power_hp || 0) - (a.performance?.power_hp || 0))[0],
    [bikes]
  );
  const lightestBike = useMemo(
    () => [...bikes].sort((a, b) => (a.performance?.weight_kg || 999) - (b.performance?.weight_kg || 999))[0],
    [bikes]
  );
  const maxTorqueBike = useMemo(
    () => [...bikes].sort((a, b) => (b.performance?.torque_nm || 0) - (a.performance?.torque_nm || 0))[0],
    [bikes]
  );

  // Filtered & Sorted Bikes
  const filteredBikes = useMemo(() => {
    let list = [...bikes];

    // 1. Category Filter
    if (activeCategory !== 'ALL') {
      list = list.filter(
        (b) =>
          b.category?.toUpperCase() === activeCategory ||
          b.type?.toUpperCase().includes(activeCategory)
      );
    }

    // 2. Brand Filter
    if (selectedBrand !== 'All Brands') {
      list = list.filter((b) => b.brand.toLowerCase() === selectedBrand.toLowerCase());
    }

    // 3. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (b) =>
          b.name?.toLowerCase().includes(q) ||
          b.brand?.toLowerCase().includes(q) ||
          b.type?.toLowerCase().includes(q)
      );
    }

    // 4. Sorting
    list.sort((a, b) => {
      if (sortBy === 'hp-desc') {
        return (b.performance?.power_hp || 0) - (a.performance?.power_hp || 0);
      }
      if (sortBy === 'speed-desc') {
        return (b.performance?.top_speed_kmh || 0) - (a.performance?.top_speed_kmh || 0);
      }
      if (sortBy === 'accel-asc') {
        return (a.performance?.acceleration_sec || 99) - (b.performance?.acceleration_sec || 99);
      }
      if (sortBy === 'rating-desc') {
        return (b.rating || 0) - (a.rating || 0);
      }
      if (sortBy === 'price-asc') {
        return (a.price_usd || 0) - (b.price_usd || 0);
      }
      return 0;
    });

    return list;
  }, [bikes, activeCategory, selectedBrand, searchQuery, sortBy]);

  return (
    <div className="bikes-page-container">
      {/* SIDEBAR */}
      <Sidebar companies={companies} />

      {/* MAIN BIKES CONTENT */}
      <div className="bikes-content">
        {/* HERO BANNER */}
        <section className="bikes-hero">
          <div className="bikes-hero-glow"></div>
          <div className="bikes-hero-tag">
            <Flame size={14} className="text-amber-400" />
            <span>High-RPM Engineering & Superbikes</span>
          </div>
          <h1 className="bikes-hero-title">
            APEX <span className="text-gold">MOTO</span> GARAGE
          </h1>
          <p className="bikes-hero-sub">
            Explore the planet's fastest superbikes, WorldSBK homologation specials, supercharged hyperbikes, and track-destroying machines.
          </p>
        </section>

        {/* HALL OF FAME STATS BANNER */}
        <div className="bikes-stats-grid">
          {fastestBike && (
            <div className="bike-stat-card">
              <div className="bike-stat-icon fastest">
                <Gauge size={22} />
              </div>
              <div className="bike-stat-info">
                <span className="label">Fastest Speed</span>
                <div className="value">{fastestBike.performance?.top_speed_kmh} <small className="text-xs text-slate-400 font-normal">KM/H</small></div>
                <span className="meta">{fastestBike.brand} {fastestBike.name}</span>
              </div>
            </div>
          )}

          {mostPowerfulBike && (
            <div className="bike-stat-card">
              <div className="bike-stat-icon power">
                <Zap size={22} />
              </div>
              <div className="bike-stat-info">
                <span className="label">Peak Horsepower</span>
                <div className="value">{mostPowerfulBike.performance?.power_hp} <small className="text-xs text-slate-400 font-normal">HP</small></div>
                <span className="meta">{mostPowerfulBike.brand} {mostPowerfulBike.name}</span>
              </div>
            </div>
          )}

          {lightestBike && (
            <div className="bike-stat-card">
              <div className="bike-stat-icon track">
                <Award size={22} />
              </div>
              <div className="bike-stat-info">
                <span className="label">Featherweight Track</span>
                <div className="value">{lightestBike.performance?.weight_kg} <small className="text-xs text-slate-400 font-normal">KG</small></div>
                <span className="meta">{lightestBike.brand} {lightestBike.name}</span>
              </div>
            </div>
          )}

          {maxTorqueBike && (
            <div className="bike-stat-card">
              <div className="bike-stat-icon torque">
                <Timer size={22} />
              </div>
              <div className="bike-stat-info">
                <span className="label">Maximum Torque</span>
                <div className="value">{maxTorqueBike.performance?.torque_nm} <small className="text-xs text-slate-400 font-normal">NM</small></div>
                <span className="meta">{maxTorqueBike.brand} {maxTorqueBike.name}</span>
              </div>
            </div>
          )}
        </div>

        {/* CONTROLS: CATEGORIES, SEARCH, SORT */}
        <div className="bikes-controls">
          {/* Category Pills */}
          <div className="bikes-category-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`cat-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search & Sort Bar */}
          <div className="bikes-search-row">
            <div className="bikes-search-bar">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search superbike model or brand (e.g. Panigale, H2R, BMW)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-slate-400 hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <select
              className="bikes-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="hp-desc">Sort by: Most Powerful (HP)</option>
              <option value="speed-desc">Sort by: Top Speed (KM/H)</option>
              <option value="accel-asc">Sort by: Fastest 0-100s</option>
              <option value="rating-desc">Sort by: Highest Rated</option>
              <option value="price-asc">Sort by: Price (Low to High)</option>
            </select>
          </div>

          {/* Brand Filter Chips */}
          <div className="brand-chips-row">
            {BRANDS.map((brand) => (
              <button
                key={brand}
                className={`brand-chip ${selectedBrand === brand ? 'active' : ''}`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* SUPERBIKES GRID */}
        {filteredBikes.length > 0 ? (
          <div className="bikes-grid">
            {filteredBikes.map((bike) => {
              const isWishlisted = wishlist.includes(bike.id);

              return (
                <div key={bike.id} className="bike-card">
                  {/* Image & Badges */}
                  <div className="bike-card-img-wrap">
                    <img src={bike.img} alt={bike.name} className="bike-card-img" loading="lazy" />
                    <div className="bike-card-badges">
                      <span className="bike-type-badge">{bike.type}</span>
                      {bike.rating && (
                        <span className="bike-type-badge bg-black/80 flex items-center gap-1">
                          <Star size={11} className="text-amber-400 fill-amber-400" />
                          {bike.rating}
                        </span>
                      )}
                    </div>
                    <button
                      className={`bike-wish-btn ${isWishlisted ? 'active' : ''}`}
                      onClick={() => toggleWishlist(bike.id)}
                      title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart size={16} className={isWishlisted ? 'fill-white' : ''} />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="bike-card-body">
                    <span className="bike-card-brand">{bike.brand}</span>
                    <h3 className="bike-card-name">{bike.name}</h3>

                    {/* Quick Specs */}
                    <div className="bike-specs-grid">
                      <div className="bike-spec-item">
                        <span className="bike-spec-label">Power</span>
                        <span className="bike-spec-val text-amber-400">
                          {bike.performance?.power_hp || '--'}
                          <span className="bike-spec-unit"> HP</span>
                        </span>
                      </div>
                      <div className="bike-spec-item">
                        <span className="bike-spec-label">Top Speed</span>
                        <span className="bike-spec-val text-cyan-400">
                          {bike.performance?.top_speed_kmh || '--'}
                          <span className="bike-spec-unit"> KM/H</span>
                        </span>
                      </div>
                      <div className="bike-spec-item">
                        <span className="bike-spec-label">0-100</span>
                        <span className="bike-spec-val text-emerald-400">
                          {bike.performance?.acceleration_sec || '--'}
                          <span className="bike-spec-unit"> s</span>
                        </span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="bike-card-footer">
                      <div className="bike-price-wrap">
                        <span className="price-label">Engine / Class</span>
                        <span className="price-val">
                          {bike.technical?.displacement_cc ? `${bike.technical.displacement_cc} cc` : `$${bike.price_usd?.toLocaleString()}`}
                        </span>
                      </div>

                      <button
                        className="bike-view-btn"
                        onClick={() => setSelectedBikeForModal(bike)}
                      >
                        SPEC SHEET <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bikes-empty">
            <Bike size={48} className="mx-auto text-slate-600 mb-2" />
            <h3>No Superbikes Found</h3>
            <p>Try clearing your search query or switching category filters.</p>
          </div>
        )}
      </div>

      {/* DETAILED SUPERBIKE SPEC MODAL (triggers RevWidget auto-hide via .modal-overlay) */}
      {selectedBikeForModal && (
        <div className="modal-overlay" onClick={() => setSelectedBikeForModal(null)}>
          <div
            className="summary-modal"
            style={{ maxWidth: '640px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="text-xs uppercase tracking-widest text-amber-400 font-['Orbitron']">
                  {selectedBikeForModal.brand}
                </span>
                <h2 className="text-xl font-black text-white font-['Orbitron']">
                  {selectedBikeForModal.name}
                </h2>
              </div>
              <button
                className="close-btn"
                onClick={() => setSelectedBikeForModal(null)}
              >
                ×
              </button>
            </div>

            <div className="modal-body scroll-list" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              <img
                src={selectedBikeForModal.img}
                alt={selectedBikeForModal.name}
                style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '12px' }}
              />

              {/* Performance Grid */}
              <div className="summary-stats-grid my-4">
                <div>
                  <span>Horsepower</span>
                  <h4>{selectedBikeForModal.performance?.power_hp} HP</h4>
                </div>
                <div>
                  <span>Top Speed</span>
                  <h4>{selectedBikeForModal.performance?.top_speed_kmh} KM/H</h4>
                </div>
                <div>
                  <span>0-100 Acceleration</span>
                  <h4>{selectedBikeForModal.performance?.acceleration_sec}s</h4>
                </div>
                <div>
                  <span>RPM Redline</span>
                  <h4 className="text-amber-400">
                    {selectedBikeForModal.performance?.redline_rpm?.toLocaleString() || '14,000'} RPM
                  </h4>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                {selectedBikeForModal.description}
              </p>

              {/* Specs Breakdown */}
              <div className="bike-modal-specs-grid">
                {/* Engine Spec */}
                <div className="bike-modal-sec">
                  <h4>Powertrain & Engine</h4>
                  <div className="bike-modal-row">
                    <span>Engine</span>
                    <strong>{selectedBikeForModal.technical?.engine}</strong>
                  </div>
                  <div className="bike-modal-row">
                    <span>Displacement</span>
                    <strong>{selectedBikeForModal.technical?.displacement_cc} cc</strong>
                  </div>
                  <div className="bike-modal-row">
                    <span>Cylinders</span>
                    <strong>{selectedBikeForModal.technical?.cylinders}</strong>
                  </div>
                  <div className="bike-modal-row">
                    <span>Transmission</span>
                    <strong>{selectedBikeForModal.technical?.transmission}</strong>
                  </div>
                </div>

                {/* Chassis Spec */}
                <div className="bike-modal-sec">
                  <h4>Chassis & Suspension</h4>
                  <div className="bike-modal-row">
                    <span>Frame</span>
                    <strong>{selectedBikeForModal.chassis?.frame}</strong>
                  </div>
                  <div className="bike-modal-row">
                    <span>Front Brakes</span>
                    <strong>{selectedBikeForModal.chassis?.brakes}</strong>
                  </div>
                  <div className="bike-modal-row">
                    <span>Front Fork</span>
                    <strong>{selectedBikeForModal.chassis?.front_suspension}</strong>
                  </div>
                  <div className="bike-modal-row">
                    <span>Rear Shock</span>
                    <strong>{selectedBikeForModal.chassis?.rear_suspension}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <span className="text-amber-400 font-bold font-['Orbitron'] text-sm">
                Est. Price: ${selectedBikeForModal.price_usd?.toLocaleString() || 'Inquire'}
              </span>
              <button
                className="order-btn"
                style={{ width: 'auto', padding: '10px 24px' }}
                onClick={() => setSelectedBikeForModal(null)}
              >
                Close Spec Sheet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BikesPage;
