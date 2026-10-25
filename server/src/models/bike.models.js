import mongoose from "mongoose";

const bikeSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    brand: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    img: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true // 'Superbike' | 'Hyperbike' | 'Track' | 'Naked' | 'Cruiser'
    },
    category: {
        type: String
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 4.8
    },
    isFamous: {
        type: Boolean,
        default: false
    },
    price_usd: {
        type: Number
    },
    performance: {
        power_hp: Number,
        top_speed_kmh: Number,
        acceleration_sec: Number, // 0-100 km/h
        torque_nm: Number,
        weight_kg: Number,
        redline_rpm: Number
    },
    technical: {
        engine: String,
        displacement_cc: Number,
        cylinders: Number,
        cooling: String,
        transmission: String,
        fuel: String
    },
    chassis: {
        frame: String,
        brakes: String,
        front_suspension: String,
        rear_suspension: String
    },
    description: String
}, { timestamps: true });

export const Bike = mongoose.model("Bike", bikeSchema);
