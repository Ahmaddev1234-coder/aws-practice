require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

const sampleProducts = [
    {
        name: "Wireless ANC Headphones",
        description: "Premium noise-canceling headphones with 40-hour battery life and spatial audio capability for immersive listening.",
        price: 299.99,
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop",
        category: "Electronics",
        inStock: true
    },
    {
        name: "Mechanical Keyboard Pro",
        description: "Hot-swappable mechanical gaming keyboard featuring tactile switches and customizable RGB backlighting.",
        price: 149.50,
        imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop",
        category: "Electronics",
        inStock: true
    },
    {
        name: "Ergonomic Desk Chair",
        description: "Breathable mesh back with active lumbar support and multi-adjustable armrests for all-day comfort.",
        price: 199.00,
        imageUrl: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=800&auto=format&fit=crop",
        category: "Furniture",
        inStock: true
    },
    {
        name: "4K UHD Monitor 27\"",
        description: "Ultra HD IPS display offering stunning color accuracy, USB-C connectivity, and incredibly slim bezels.",
        price: 349.99,
        imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop",
        category: "Electronics",
        inStock: true
    },
    {
        name: "Smart Watch Series X",
        description: "Comprehensive fitness and health tracker equipped with continuous ECG, blood oxygen monitor, and cellular.",
        price: 399.00,
        imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop",
        category: "Wearables",
        inStock: true
    },
    {
        name: "Bluetooth Portable Speaker",
        description: "Rugged, waterproof mini speaker delivering exceptionally powerful bass with a reliable 12-hour playtime.",
        price: 59.99,
        imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop",
        category: "Electronics",
        inStock: true
    },
    {
        name: "Ceramic Coffee Mug Craft Set",
        description: "A gorgeous set of 4 individually artisan-crafted ceramic mugs finished in calming pastel colors.",
        price: 35.00,
        imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&auto=format&fit=crop",
        category: "Kitchen",
        inStock: true
    },
    {
        name: "Urban Canvas Laptop Backpack",
        description: "Water-resistant commuter backpack with heavily padded laptop sleeve and security anti-theft back pocket.",
        price: 75.00,
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop",
        category: "Accessories",
        inStock: true
    },
    {
        name: "Aromatherapy Essential Diffuser",
        description: "Elegant wood grain finish diffuser running with 7 soothing LED light settings and intelligent auto shut-off.",
        price: 28.50,
        imageUrl: "https://images.unsplash.com/photo-1608528577891-eb05fbd5b0b6?w=800&auto=format&fit=crop",
        category: "Home",
        inStock: true
    },
    {
        name: "Premium Alignment Yoga Mat",
        description: "Thick, eco-friendly, and profoundly non-slip exercise mat thoughtfully etched with perfect alignment lines.",
        price: 49.99,
        imageUrl: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop",
        category: "Fitness",
        inStock: true
    }
];

const importData = async () => {
    try {
        await connectDB();
        console.log('Clearing old data...');
        await Product.deleteMany();

        console.log('Adding sample products...');
        await Product.insertMany(sampleProducts);

        console.log('Data Imported successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
