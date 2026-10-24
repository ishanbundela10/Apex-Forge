import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  ArrowLeft, Home, Flame, Search, LayoutGrid, 
  Car, Zap, Gauge, Timer, AlertCircle 
} from 'lucide-react';
import Sidebar from '../Components/Sidebar';
import VehicleCard from '../Components/VehicleCard';
import './CategoryPage.css';

const CATEGORY_TITLES = {
  hypercars: { title: "HYPERCARS", desc: "800+ HP Extreme Speed & Megacar Masterpieces" },
  jdm: { title: "JDM LEGENDS", desc: "Iconic Japanese Engineering & Rotary Legends" },
  track: { title: "TRACK WEAPONS", desc: "Nürburgring Record Holders & Aerodynamic Monsters" },
  classic: { title: "VINTAGE CLASSICS", desc: "Historic Collector Masterpieces & Golden Era Exotics" }
};

const CategoryPage = () => {
  const { categoryType } = useParams(); // 'hypercars', 'jdm', 'track', 'classic'
  const [allCars, setAllCars] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');

  // Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Fetch All Cars
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [carsRes, companiesRes] = await Promise.all([
          axios.get('http://localhost:1003/api/cars'),
          axios.get('http://localhost:1003/api/companies')
        ]);
        setAllCars(carsRes.data || []);
        setCompanies(companiesRes.data || []);
      } catch (err) {
        console.error("Error loading category page data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter Cars based on Category URL
  const categoryCars = useMemo(() => {
    const key = (categoryType || '').toLowerCase();

    return allCars.filter((car) => {
      const type = (car.type || '').toLowerCase();
      const country = (car.production?.country || '').toLowerCase();
      const brand = (car.brand || '').toLowerCase();
      const era = (car.era || '').toLowerCase();

      if (key === 'hypercars') {
        return type.includes('hyper') || (car.performance?.power_hp || 0) >= 800;
      }
      if (key === 'jdm') {
        return (
          country.includes('japan') ||
          ['nissan', 'toyota', 'honda', 'mazda', 'subaru', 'mitsuoka', 'acura', 'tommykaira'].includes(brand)
        );
      }
      if (key === 'track') {
        return (
          type.includes('track') || 
          type.includes('race') || 
          type.includes('gt3') || 
          type.includes('cup') ||
          type.includes('rally')
        );
      }
      if (key === 'classic') {
        return (
          type.includes('classic') ||
          ['1950s', '1960s', '1970s', '1980s'].some((e) => era.includes(e)) ||
          (car.production?.start_year && car.production.start_year < 1990)
        );
      }
      return true;
    });
  }, [allCars, categoryType]);

  // Search & Sort Filtered List
  const filteredAndSortedCars = useMemo(() => {
    let list = [...categoryCars];

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (car) =>
          car.name?.toLowerCase().includes(q) ||
          car.brand?.toLowerCase().includes(q) ||
          car.type?.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      if (sortBy === 'hp') return (b.performance?.power_hp || 0) - (a.performance?.power_hp || 0);
      if (sortBy === 'speed') return (b.performance?.top_speed_kmh || 0) - (a.performance?.top_speed_kmh || 0);
      if (sortBy === 'accel') return (a.performance?.acceleration_sec || 999) - (b.performance?.acceleration_sec || 999);
      return (a.name || '').localeCompare(b.name || '');
    });

    return list;
  }, [categoryCars, search, sortBy]);

  const toggleWishlist = (car) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => (item._id || item.id) === (car._id || car.id));
      return exists
        ? prev.filter((item) => (item._id || item.id) !== (car._id || car.id))
        : [...prev, car];
    });
  };

  const meta = CATEGORY_TITLES[categoryType?.toLowerCase()] || {
    title: "CAR COLLECTION",
    desc: "Explore curated performance vehicles"
  };

  return (
    <div className="category-page-container">
      <div className="cat-layout">
        {/* SIDEBAR */}
        <Sidebar companies={companies} />

        {/* MAIN CONTENT */}
        <main className="cat-main">
          {/* TOP NAV BAR */}
          <div className="cat-topbar">
            <Link to="/" className="cat-btn">
              <Home size={16} /> HOME
            </Link>
            <Link to="/" className="cat-back-btn">
              <ArrowLeft size={16} /> BACK TO GARAGE
            </Link>
          </div>

          {/* HEADER CARD */}
          <section className="cat-header-card">
            <div className="cat-header-info">
              <div className="cat-chip">
                <Flame size={14} className="text-gold" /> Category Explore
              </div>
              <h1 className="cat-title">{meta.title}</h1>
              <p className="cat-desc">{meta.desc}</p>
            </div>

            <div className="cat-stat-box">
              <span className="stat-lbl">Total Vehicles</span>
              <span className="stat-num">{categoryCars.length}</span>
            </div>
          </section>

          {/* SEARCH & SORT BAR */}
          <section className="cat-filter-bar">
            <div className="cat-search-input">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search within this category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="cat-sort-select">
              <LayoutGrid size={16} />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="name">Sort by Name</option>
                <option value="hp">Sort by Power (HP)</option>
                <option value="speed">Sort by Top Speed</option>
                <option value="accel">Sort by 0-100 Time</option>
              </select>
            </div>
          </section>

          {/* CARS GRID */}
          {loading ? (
            <div className="cat-loading">
              <div className="cat-spinner"></div>
              <p>Fetching {meta.title}...</p>
            </div>
          ) : filteredAndSortedCars.length === 0 ? (
            <div className="cat-empty">
              <AlertCircle size={32} />
              <h3>No Cars Found</h3>
              <p>No vehicles match your search query in this category.</p>
            </div>
          ) : (
            <div className="cat-cars-grid">
              {filteredAndSortedCars.map((car) => (
                <VehicleCard
                  key={car._id || car.id}
                  car={car}
                  wishlist={wishlist}
                  toggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CategoryPage;