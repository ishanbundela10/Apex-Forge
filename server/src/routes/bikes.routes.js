import express from "express";
import { Bike } from "../models/bike.models.js";

const router = express.Router();

export const DEFAULT_BIKES = [
  {
    id: "kawasaki-ninja-h2r",
    brand: "Kawasaki",
    name: "Ninja H2R",
    type: "Hyperbike",
    category: "HYPERBIKE",
    isFamous: true,
    rating: 5.0,
    price_usd: 58000,
    img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 310,
      top_speed_kmh: 400,
      acceleration_sec: 2.5,
      torque_nm: 165,
      weight_kg: 216,
      redline_rpm: 14000
    },
    technical: {
      engine: "998cc Supercharged Inline-4 DOHC",
      displacement_cc: 998,
      cylinders: 4,
      cooling: "Liquid-Cooled with Ram Air",
      transmission: "6-speed Dog-ring with Quickshifter",
      fuel: "Supercharged Petrol"
    },
    chassis: {
      frame: "Trellis, High-tensile Steel with Swingarm Mounting Plate",
      brakes: "Dual Brembo Stylema 330mm discs with 4-piston calipers",
      front_suspension: "KYB 43mm inverted AOB fork with top-out springs",
      rear_suspension: "Öhlins TTX36 gas-charged shock"
    },
    description: "The apex predator of two wheels. The supercharged Ninja H2R produces an astronomical 310 HP and has clocked 400 km/h on closed courses."
  },
  {
    id: "ducati-panigale-v4-r",
    brand: "Ducati",
    name: "Panigale V4 R",
    type: "Track",
    category: "TRACK",
    isFamous: true,
    rating: 4.9,
    price_usd: 45000,
    img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 240,
      top_speed_kmh: 330,
      acceleration_sec: 2.7,
      torque_nm: 118,
      weight_kg: 167,
      redline_rpm: 16500
    },
    technical: {
      engine: "998cc Desmosedici Stradale R V4 90°",
      displacement_cc: 998,
      cylinders: 4,
      cooling: "Liquid-Cooled",
      transmission: "6-speed with Ducati Quick Shift (DQS) EVO 2",
      fuel: "Race Petrol"
    },
    chassis: {
      frame: "Aluminum alloy Front Frame with optimized stiffness",
      brakes: "Dual Brembo Monobloc Stylema R 330mm discs",
      front_suspension: "Öhlins NPX 25/30 pressurized 43mm fully adjustable fork",
      rear_suspension: "Öhlins TTX36 fully adjustable unit"
    },
    description: "Ducati's road-legal WorldSBK homologation special revving to a staggering 16,500 RPM with carbon aerodynamic winglets."
  },
  {
    id: "bmw-m-1000-rr",
    brand: "BMW",
    name: "M 1000 RR",
    type: "Superbike",
    category: "SUPERBIKE",
    isFamous: true,
    rating: 4.9,
    price_usd: 37990,
    img: "https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 212,
      top_speed_kmh: 314,
      acceleration_sec: 2.8,
      torque_nm: 113,
      weight_kg: 192,
      redline_rpm: 15100
    },
    technical: {
      engine: "999cc Water/Oil-Cooled 4-cylinder 4-stroke with ShiftCam",
      displacement_cc: 999,
      cylinders: 4,
      cooling: "Water/Oil-Cooled",
      transmission: "6-speed claw-shifted gearbox",
      fuel: "Premium Unleaded"
    },
    chassis: {
      frame: "Bridge-type aluminum laminate frame",
      brakes: "Twin M Brakes radial 4-piston calipers 320mm discs",
      front_suspension: "Upside-down telescopic fork 45mm with compression rebound",
      rear_suspension: "Aluminum swing arm with Full Floater Pro"
    },
    description: "The very first M model from BMW Motorrad. Engineered on the WorldSBK racetrack with carbon M winglets delivering 22.6 kg of aerodynamic downforce."
  },
  {
    id: "suzuki-hayabusa-gsx1300r",
    brand: "Suzuki",
    name: "Hayabusa GSX1300R",
    type: "Hyperbike",
    category: "HYPERBIKE",
    isFamous: true,
    rating: 4.8,
    price_usd: 18799,
    img: "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 190,
      top_speed_kmh: 299,
      acceleration_sec: 2.85,
      torque_nm: 150,
      weight_kg: 264,
      redline_rpm: 11000
    },
    technical: {
      engine: "1,340cc 4-stroke liquid-cooled DOHC inline-four",
      displacement_cc: 1340,
      cylinders: 4,
      cooling: "Liquid-Cooled",
      transmission: "6-speed constant mesh with bidirectional quickshifter",
      fuel: "Unleaded Petrol"
    },
    chassis: {
      frame: "Twin-spar aluminum frame and swingarm",
      brakes: "Brembo Stylema, 4-piston, twin disc, ABS-equipped",
      front_suspension: "KYB inverted telescopic, coil spring, oil damped",
      rear_suspension: "Link type, single shock, coil spring, oil damped"
    },
    description: "The legendary Peregrine Falcon. The quintessential hyper-sport touring motorcycle celebrated for limitless roll-on torque and iconic aerodynamic silhouette."
  },
  {
    id: "yamaha-yzf-r1m",
    brand: "Yamaha",
    name: "YZF-R1M",
    type: "Superbike",
    category: "SUPERBIKE",
    isFamous: true,
    rating: 4.8,
    price_usd: 27599,
    img: "https://images.unsplash.com/photo-1558981408-db0ecd8a1ee4?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 200,
      top_speed_kmh: 299,
      acceleration_sec: 2.9,
      torque_nm: 112,
      weight_kg: 202,
      redline_rpm: 14500
    },
    technical: {
      engine: "998cc liquid-cooled inline 4-cylinder DOHC Crossplane CP4",
      displacement_cc: 998,
      cylinders: 4,
      cooling: "Liquid-Cooled",
      transmission: "6-speed; multiplate assist and slipper clutch",
      fuel: "Premium Unleaded"
    },
    chassis: {
      frame: "Aluminum Deltabox frame with magnesium subframe",
      brakes: "Dual 320mm hydraulic disc with unified brake system & ABS",
      front_suspension: "43mm Öhlins Electronic Racing Suspension (ERS) NPX fork",
      rear_suspension: "Öhlins ERS single shock with piggyback reservoir"
    },
    description: "Featuring MotoGP crossplane crankshaft technology that produces an unmistakable growl and blistering cornering precision with carbon fiber bodywork."
  },
  {
    id: "aprilia-rsv4-factory-1100",
    brand: "Aprilia",
    name: "RSV4 Factory 1100",
    type: "Superbike",
    category: "SUPERBIKE",
    isFamous: false,
    rating: 4.9,
    price_usd: 25999,
    img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 217,
      top_speed_kmh: 305,
      acceleration_sec: 2.8,
      torque_nm: 125,
      weight_kg: 199,
      redline_rpm: 13600
    },
    technical: {
      engine: "1,099cc Longitudinal 65° V4 cylinder, 4-valves per cylinder",
      displacement_cc: 1099,
      cylinders: 4,
      cooling: "Liquid-Cooled",
      transmission: "6-speed with Aprilia Quick Shift (AQS) UP/DOWN",
      fuel: "Premium Petrol"
    },
    chassis: {
      frame: "Aluminum dual beam chassis with pressed and cast sheet elements",
      brakes: "Dual 330 mm floating stainless steel disc with Brembo Stylema",
      front_suspension: "Smart EC 2.0 electronically managed Öhlins NIX fork",
      rear_suspension: "Upside-down double braced aluminum swingarm, Öhlins TTX"
    },
    description: "An Italian masterpiece powered by a roaring 65° V4 engine with integrated winglets developed in the wind tunnel."
  },
  {
    id: "ktm-1290-super-duke-r-evo",
    brand: "KTM",
    name: "1290 Super Duke R Evo",
    type: "Naked",
    category: "NAKED",
    isFamous: true,
    rating: 4.8,
    price_usd: 20499,
    img: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 180,
      top_speed_kmh: 290,
      acceleration_sec: 2.9,
      torque_nm: 140,
      weight_kg: 189,
      redline_rpm: 10500
    },
    technical: {
      engine: "1,301cc 75° V-twin, 4-stroke, DOHC",
      displacement_cc: 1301,
      cylinders: 2,
      cooling: "Liquid-Cooled",
      transmission: "6-speed with PANKL Racing gearbox",
      fuel: "Unleaded 95/98"
    },
    chassis: {
      frame: "Chrome-moly tubular space frame, powder-coated",
      brakes: "2x Brembo Stylema monobloc 4-piston caliper 320mm",
      front_suspension: "WP Semi-active Technology (SAT) USD Ø 48 mm",
      rear_suspension: "WP SAT monoshock with linkage"
    },
    description: "Known affectionately as 'The Beast'. Torquey 1301cc LC8 V-twin with semi-active suspension delivering brutal acceleration."
  },
  {
    id: "triumph-rocket-3-r",
    brand: "Triumph",
    name: "Rocket 3 R",
    type: "Cruiser",
    category: "CRUISER",
    isFamous: false,
    rating: 4.7,
    price_usd: 23895,
    img: "https://images.unsplash.com/photo-1558981420-87aa92d023b4?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 165,
      top_speed_kmh: 235,
      acceleration_sec: 2.73,
      torque_nm: 221,
      weight_kg: 291,
      redline_rpm: 7000
    },
    technical: {
      engine: "2,458cc Inline 3-cylinder, water-cooled, DOHC",
      displacement_cc: 2458,
      cylinders: 3,
      cooling: "Liquid-Cooled",
      transmission: "6-speed with torque assist hydraulic clutch",
      fuel: "Petrol"
    },
    chassis: {
      frame: "Full aluminum frame with spine and central engine casting",
      brakes: "Dual 320mm discs, Brembo M4.30 Stylema 4-piston radial monobloc",
      front_suspension: "Showa 47mm upside-down 1+1 cartridge front forks",
      rear_suspension: "Fully adjustable Showa piggyback reservoir RSU"
    },
    description: "The world's largest production motorcycle engine. 2.5 litres of displacement producing a seismic 221 Nm of torque."
  },
  {
    id: "ducati-diavel-v4",
    brand: "Ducati",
    name: "Diavel V4",
    type: "Cruiser",
    category: "CRUISER",
    isFamous: false,
    rating: 4.8,
    price_usd: 26995,
    img: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 168,
      top_speed_kmh: 270,
      acceleration_sec: 3.0,
      torque_nm: 126,
      weight_kg: 223,
      redline_rpm: 11500
    },
    technical: {
      engine: "1,158cc V4 Granturismo, 4 valves per cylinder",
      displacement_cc: 1158,
      cylinders: 4,
      cooling: "Liquid-Cooled",
      transmission: "6-speed with Ducati Quick Shift UP/DOWN",
      fuel: "Petrol"
    },
    chassis: {
      frame: "Aluminum monocoque frame",
      brakes: "Dual 330mm semi-floating discs, radially mounted Brembo Stylema",
      front_suspension: "Fully adjustable 50mm USD fork",
      rear_suspension: "Fully adjustable monoshock, single-sided aluminum swingarm"
    },
    description: "Muscular, sporty, and extravagant. The Diavel V4 synthesizes cruiser comfort with superbike-grade V4 performance."
  },
  {
    id: "honda-cbr1000rr-r-fireblade-sp",
    brand: "Honda",
    name: "CBR1000RR-R Fireblade SP",
    type: "Track",
    category: "TRACK",
    isFamous: false,
    rating: 4.8,
    price_usd: 28900,
    img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80",
    performance: {
      power_hp: 215,
      top_speed_kmh: 305,
      acceleration_sec: 2.85,
      torque_nm: 113,
      weight_kg: 201,
      redline_rpm: 14500
    },
    technical: {
      engine: "999cc Liquid-Cooled 4-Stroke 16-Valve DOHC Inline-4",
      displacement_cc: 999,
      cylinders: 4,
      cooling: "Liquid-Cooled",
      transmission: "6-speed with Quickshifter",
      fuel: "Premium Unleaded"
    },
    chassis: {
      frame: "Aluminum twin-spar frame",
      brakes: "Dual 330mm discs with Brembo Stylema 4-piston calipers",
      front_suspension: "Öhlins NPX Smart-EC 43mm inverted fork",
      rear_suspension: "Öhlins TTX36 Smart-EC monoshock"
    },
    description: "Born on the MotoGP circuit. Features the identical bore and stroke as the RC213V with MotoGP winglets."
  }
];

// 1. GET ALL BIKES (with filter / search)
router.get("/", async (req, res) => {
  try {
    const { brand, type, category, search } = req.query;
    let bikesFromDb = [];
    try {
      let query = {};
      if (brand) query.brand = new RegExp(`^${brand}$`, "i");
      if (type) query.type = new RegExp(`^${type}$`, "i");
      if (category) query.category = new RegExp(`^${category}$`, "i");
      if (search) {
        query.$or = [
          { name: new RegExp(search, "i") },
          { brand: new RegExp(search, "i") }
        ];
      }
      bikesFromDb = await Bike.find(query);
    } catch (e) {
      // Mongo not ready or table empty, fallback to static dataset
    }

    if (bikesFromDb && bikesFromDb.length > 0) {
      return res.status(200).json(bikesFromDb);
    }

    // Filter DEFAULT_BIKES
    let results = [...DEFAULT_BIKES];
    if (brand) {
      results = results.filter(b => b.brand.toLowerCase() === brand.toLowerCase());
    }
    if (type) {
      results = results.filter(b => b.type.toLowerCase() === type.toLowerCase());
    }
    if (category) {
      results = results.filter(b => b.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(b => b.name.toLowerCase().includes(q) || b.brand.toLowerCase().includes(q));
    }

    return res.status(200).json(results);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 2. GET FAMOUS BIKES
router.get("/famous", async (req, res) => {
  try {
    let famous = [];
    try {
      famous = await Bike.find({ isFamous: true });
    } catch (e) {}

    if (famous && famous.length > 0) {
      return res.status(200).json(famous);
    }

    return res.status(200).json(DEFAULT_BIKES.filter(b => b.isFamous));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 3. GET SPECIFIC BIKE BY ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let bike = null;
    try {
      bike = await Bike.findOne({ id });
    } catch (e) {}

    if (!bike) {
      bike = DEFAULT_BIKES.find(b => b.id.toLowerCase() === id.toLowerCase());
    }

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }
    return res.status(200).json(bike);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 4. GET BIKE BY BRAND AND MODEL
router.get("/brand/:brandName/:modelName", async (req, res) => {
  try {
    const { brandName, modelName } = req.params;
    let bike = null;
    try {
      bike = await Bike.findOne({
        brand: { $regex: new RegExp(`^${brandName}$`, "i") },
        name: { $regex: new RegExp(`^${modelName}$`, "i") }
      });
    } catch (e) {}

    if (!bike) {
      bike = DEFAULT_BIKES.find(
        b => b.brand.toLowerCase() === brandName.toLowerCase() &&
             b.name.toLowerCase() === modelName.toLowerCase()
      );
    }

    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }
    return res.status(200).json(bike);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
