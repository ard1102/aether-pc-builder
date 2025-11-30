const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const cpus = [
    // Existing (Updated by User)
    {
        id: 'c1', type: 'CPU', name: 'AMD Ryzen 7 9800X3D', price: 479, brand: 'AMD', image: 'https://m.media-amazon.com/images/I/51f2hk81eGL._AC_SL1000_.jpg', link: 'https://www.amazon.com/AMD-Ryzen-7800X3D-16-Thread-Processor/dp/B0BTZB7F88',
        specs: { socket: 'AM5', wattage: 120, cores: 8, baseClock: 4.7, boostClock: 5.2, integratedGraphics: true }
    },
    {
        id: 'c2', type: 'CPU', name: 'AMD Ryzen 5 7600X', price: 199, brand: 'AMD', image: 'https://m.media-amazon.com/images/I/51J484s-NML._AC_SL1000_.jpg', link: 'https://www.amazon.com/AMD-7600X-12-Thread-Unlocked-Processor/dp/B0BBJDS62N',
        specs: { socket: 'AM5', wattage: 105, cores: 6, baseClock: 4.7, boostClock: 5.3, integratedGraphics: true }
    },
    {
        id: 'c3', type: 'CPU', name: 'Intel Core Ultra 9 285K', price: 589, brand: 'Intel', image: 'https://m.media-amazon.com/images/I/61uJ8B8qVJL._AC_SL1500_.jpg', link: '',
        specs: { socket: 'LGA1851', wattage: 125, cores: 24, baseClock: 3.2, boostClock: 5.7, integratedGraphics: true }
    },
    {
        id: 'c4', type: 'CPU', name: 'Intel Core i9-14900K', price: 529, brand: 'Intel', image: 'https://m.media-amazon.com/images/I/61uJ8B8qVJL._AC_SL1500_.jpg', link: 'https://www.amazon.com/Intel-i9-14900K-Desktop-Processor-Unlocked/dp/B0CGJDKLB8',
        specs: { socket: 'LGA1700', wattage: 125, cores: 24, baseClock: 3.2, boostClock: 6.0, integratedGraphics: true }
    },
    {
        id: 'c5', type: 'CPU', name: 'Intel Core i5-14600K', price: 299, brand: 'Intel', image: 'https://m.media-amazon.com/images/I/614L9g4sY6L._AC_SL1000_.jpg', link: 'https://www.amazon.com/Intel-i5-13600K-Desktop-Processor-Unlocked/dp/B0BCDR9M33',
        specs: { socket: 'LGA1700', wattage: 125, cores: 14, baseClock: 3.5, boostClock: 5.3, integratedGraphics: true }
    },
    // New Research
    {
        id: 'c6', type: 'CPU', name: 'AMD Ryzen 9 9950X3D', price: 699, brand: 'AMD', image: 'https://m.media-amazon.com/images/I/51f2hk81eGL._AC_SL1000_.jpg', link: '',
        specs: { socket: 'AM5', wattage: 170, cores: 16, baseClock: 4.2, boostClock: 5.7, integratedGraphics: true }
    },
    {
        id: 'c7', type: 'CPU', name: 'AMD Ryzen 5 9600X', price: 240, brand: 'AMD', image: 'https://m.media-amazon.com/images/I/51J484s-NML._AC_SL1000_.jpg', link: '',
        specs: { socket: 'AM5', wattage: 65, cores: 6, baseClock: 3.9, boostClock: 5.4, integratedGraphics: true }
    },
    {
        id: 'c8', type: 'CPU', name: 'Intel Core i7-14700K', price: 389, brand: 'Intel', image: 'https://m.media-amazon.com/images/I/61uJ8B8qVJL._AC_SL1500_.jpg', link: '',
        specs: { socket: 'LGA1700', wattage: 125, cores: 20, baseClock: 3.4, boostClock: 5.6, integratedGraphics: true }
    },
    {
        id: 'c9', type: 'CPU', name: 'AMD Ryzen 7 7800X3D', price: 369, brand: 'AMD', image: 'https://m.media-amazon.com/images/I/51f2hk81eGL._AC_SL1000_.jpg', link: 'https://www.amazon.com/AMD-Ryzen-7800X3D-16-Thread-Processor/dp/B0BTZB7F88',
        specs: { socket: 'AM5', wattage: 120, cores: 8, baseClock: 4.2, boostClock: 5.0, integratedGraphics: true }
    }
];

const motherboards = [
    // Existing
    {
        id: 'm1', type: 'Motherboard', name: 'ASUS ROG Strix X870E-E', price: 499, brand: 'ASUS', image: 'https://m.media-amazon.com/images/I/81w-w-w-w-L._AC_SL1500_.jpg', link: '',
        specs: { socket: 'AM5', formFactor: 'ATX', chipset: 'X870E', memoryType: 'DDR5', memorySlots: 4, maxMemory: 192 }
    },
    {
        id: 'm2', type: 'Motherboard', name: 'MSI MAG B650 Tomahawk', price: 219, brand: 'MSI', image: 'https://m.media-amazon.com/images/I/81G-3G-3G-L._AC_SL1500_.jpg', link: 'https://www.amazon.com/MSI-B650-Tomahawk-Motherboard-Processors/dp/B0BHCCNSRH',
        specs: { socket: 'AM5', formFactor: 'ATX', chipset: 'B650', memoryType: 'DDR5', memorySlots: 4, maxMemory: 128 }
    },
    {
        id: 'm3', type: 'Motherboard', name: 'Gigabyte Z890 AORUS Elite', price: 279, brand: 'Gigabyte', image: 'https://m.media-amazon.com/images/I/81w-w-w-w-L._AC_SL1500_.jpg', link: '',
        specs: { socket: 'LGA1851', formFactor: 'ATX', chipset: 'Z890', memoryType: 'DDR5', memorySlots: 4, maxMemory: 192 }
    },
    {
        id: 'm4', type: 'Motherboard', name: 'MSI PRO Z790-A WiFi', price: 239, brand: 'MSI', image: 'https://m.media-amazon.com/images/I/81w-w-w-w-L._AC_SL1500_.jpg', link: '',
        specs: { socket: 'LGA1700', formFactor: 'ATX', chipset: 'Z790', memoryType: 'DDR5', memorySlots: 4, maxMemory: 192 }
    },
    {
        id: 'm5', type: 'Motherboard', name: 'ASRock B760M Steel Legend', price: 159, brand: 'ASRock', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { socket: 'LGA1700', formFactor: 'Micro-ATX', chipset: 'B760', memoryType: 'DDR5', memorySlots: 4, maxMemory: 128 }
    },
    // New Research
    {
        id: 'm6', type: 'Motherboard', name: 'ASRock B650E Taichi Lite', price: 259, brand: 'ASRock', image: 'https://m.media-amazon.com/images/I/81G-3G-3G-L._AC_SL1500_.jpg', link: '',
        specs: { socket: 'AM5', formFactor: 'E-ATX', chipset: 'B650E', memoryType: 'DDR5', memorySlots: 4, maxMemory: 192 }
    },
    {
        id: 'm7', type: 'Motherboard', name: 'Gigabyte B650 Gaming X AX', price: 189, brand: 'Gigabyte', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { socket: 'AM5', formFactor: 'ATX', chipset: 'B650', memoryType: 'DDR5', memorySlots: 4, maxMemory: 192 }
    },
    {
        id: 'm8', type: 'Motherboard', name: 'ASUS ROG Strix Z790-E Gaming WiFi II', price: 439, brand: 'ASUS', image: 'https://m.media-amazon.com/images/I/81w-w-w-w-L._AC_SL1500_.jpg', link: '',
        specs: { socket: 'LGA1700', formFactor: 'ATX', chipset: 'Z790', memoryType: 'DDR5', memorySlots: 4, maxMemory: 192 }
    }
];

const rams = [
    // Existing
    {
        id: 'r1', type: 'RAM', name: 'Corsair Vengeance 32GB (2x16GB) DDR5-6000', price: 119, brand: 'Corsair', image: 'https://m.media-amazon.com/images/I/61-61-61-61._AC_SL1500_.jpg', link: 'https://www.amazon.com/CORSAIR-Vengeance-6000MHz-Compatible-Computer/dp/B0B771BL4S',
        specs: { memoryType: 'DDR5', capacity: 32, speed: 6000, modules: 2 }
    },
    {
        id: 'r2', type: 'RAM', name: 'G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5-6400', price: 249, brand: 'G.Skill', image: 'https://m.media-amazon.com/images/I/61-61-61-61._AC_SL1500_.jpg', link: 'https://www.amazon.com/G-Skill-Trident-288-Pin-CL32-39-39-102-F5-6400J3239G16GX2-TZ5RK/dp/B09QS2K59B',
        specs: { memoryType: 'DDR5', capacity: 64, speed: 6400, modules: 2 }
    },
    {
        id: 'r3', type: 'RAM', name: 'TeamGroup T-Force Delta 32GB DDR5-6000', price: 105, brand: 'TeamGroup', image: 'https://m.media-amazon.com/images/I/61-61-61-61._AC_SL1500_.jpg', link: '',
        specs: { memoryType: 'DDR5', capacity: 32, speed: 6000, modules: 2 }
    },
    // New Research
    {
        id: 'r4', type: 'RAM', name: 'G.Skill Trident Z5 Neo RGB 32GB DDR5-6000 CL30', price: 129, brand: 'G.Skill', image: 'https://m.media-amazon.com/images/I/61-61-61-61._AC_SL1500_.jpg', link: '',
        specs: { memoryType: 'DDR5', capacity: 32, speed: 6000, modules: 2 }
    },
    {
        id: 'r5', type: 'RAM', name: 'Kingston Fury Renegade RGB 32GB DDR5-7200', price: 169, brand: 'Kingston', image: 'https://m.media-amazon.com/images/I/61-61-61-61._AC_SL1500_.jpg', link: '',
        specs: { memoryType: 'DDR5', capacity: 32, speed: 7200, modules: 2 }
    }
];

const gpus = [
    // Existing
    {
        id: 'g1', type: 'GPU', name: 'NVIDIA GeForce RTX 5090', price: 1999, brand: 'NVIDIA', image: 'https://m.media-amazon.com/images/I/61-61-61-61._AC_SL1500_.jpg', link: '',
        specs: { chipset: 'RTX 5090', memory: 32, length: 350, tdp: 600 }
    },
    {
        id: 'g2', type: 'GPU', name: 'NVIDIA GeForce RTX 5080', price: 1199, brand: 'NVIDIA', image: 'https://m.media-amazon.com/images/I/61-61-61-61._AC_SL1500_.jpg', link: '',
        specs: { chipset: 'RTX 5080', memory: 16, length: 330, tdp: 400 }
    },
    {
        id: 'g3', type: 'GPU', name: 'NVIDIA GeForce RTX 4070 Ti Super', price: 799, brand: 'NVIDIA', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: 'https://www.amazon.com/ASUS-Gaming-GeForce-Graphics-DisplayPort/dp/B0CSDC71Q7',
        specs: { chipset: 'RTX 4070 Ti Super', memory: 16, length: 300, tdp: 285 }
    },
    {
        id: 'g4', type: 'GPU', name: 'AMD Radeon RX 7900 XTX', price: 949, brand: 'AMD', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: 'https://www.amazon.com/XFX-Speedster-MERC310-Graphics-RX-79XMERCB9/dp/B0BNLSZ23M',
        specs: { chipset: 'RX 7900 XTX', memory: 24, length: 340, tdp: 355 }
    },
    {
        id: 'g5', type: 'GPU', name: 'AMD Radeon RX 7800 XT', price: 499, brand: 'AMD', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { chipset: 'RX 7800 XT', memory: 16, length: 280, tdp: 263 }
    },
    // New Research
    {
        id: 'g6', type: 'GPU', name: 'AMD Radeon RX 9070 XT', price: 649, brand: 'AMD', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { chipset: 'RX 9070 XT', memory: 16, length: 320, tdp: 300 }
    },
    {
        id: 'g7', type: 'GPU', name: 'Intel Arc B580', price: 249, brand: 'Intel', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { chipset: 'Arc B580', memory: 12, length: 280, tdp: 190 }
    }
];

const storages = [
    // Existing
    {
        id: 's1', type: 'Storage', name: 'Samsung 990 PRO 2TB NVMe', price: 169, brand: 'Samsung', image: 'https://m.media-amazon.com/images/I/81-81-81-81._AC_SL1500_.jpg', link: 'https://www.amazon.com/SAMSUNG-Internal-Gaming-Mz-V9P2T0B-AM/dp/B0BHJJ9Y77',
        specs: { storageType: 'NVMe SSD', capacity: 2000 }
    },
    {
        id: 's2', type: 'Storage', name: 'WD Black SN850X 1TB NVMe', price: 99, brand: 'WD', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: 'https://www.amazon.com/WD_BLACK-SN850X-Internal-Gaming-Solid/dp/B0B7CKVCCV',
        specs: { storageType: 'NVMe SSD', capacity: 1000 }
    },
    {
        id: 's3', type: 'Storage', name: 'Crucial P3 Plus 2TB NVMe', price: 119, brand: 'Crucial', image: 'https://m.media-amazon.com/images/I/81-81-81-81._AC_SL1500_.jpg', link: '',
        specs: { storageType: 'NVMe SSD', capacity: 2000 }
    }
];

const psus = [
    // Existing
    {
        id: 'p1', type: 'PSU', name: 'Corsair RM1000e 1000W 80+ Gold', price: 179, brand: 'Corsair', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: 'https://www.amazon.com/Corsair-RM1000e-Modular-Low-Noise-Supply/dp/B0BYQHWJXC',
        specs: { wattage: 1000, efficiency: '80+ Gold', modular: 'Full' }
    },
    {
        id: 'p2', type: 'PSU', name: 'Seasonic Vertex GX-1200 1200W', price: 239, brand: 'Seasonic', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { wattage: 1200, efficiency: '80+ Gold', modular: 'Full' }
    },
    {
        id: 'p3', type: 'PSU', name: 'MSI MAG A850GL 850W Gold', price: 109, brand: 'MSI', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { wattage: 850, efficiency: '80+ Gold', modular: 'Full' }
    },
    {
        id: 'p4', type: 'PSU', name: 'EVGA SuperNOVA 750 GT', price: 89, brand: 'EVGA', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { wattage: 750, efficiency: '80+ Gold', modular: 'Full' }
    }
];

const cases = [
    // Existing
    {
        id: 'ca1', type: 'Case', name: 'Corsair 4000D Airflow', price: 104, brand: 'Corsair', image: 'https://m.media-amazon.com/images/I/81-81-81-81._AC_SL1500_.jpg', link: 'https://www.amazon.com/Corsair-4000D-Airflow-Tempered-Mid-Tower/dp/B08C7BGV3D',
        specs: { formFactor: ['ATX', 'Micro-ATX', 'Mini-ITX'], maxGPULength: 360 }
    },
    {
        id: 'ca2', type: 'Case', name: 'Hyte Y70 Touch', price: 359, brand: 'Hyte', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { formFactor: ['ATX', 'Micro-ATX', 'Mini-ITX'], maxGPULength: 390 }
    },
    {
        id: 'ca3', type: 'Case', name: 'Lian Li O11 Dynamic EVO', price: 159, brand: 'Lian Li', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: 'https://www.amazon.com/Lian-Li-O11-Dynamic-EVO/dp/B09QHL8DNZ',
        specs: { formFactor: ['ATX', 'Micro-ATX', 'Mini-ITX'], maxGPULength: 422 }
    },
    {
        id: 'ca4', type: 'Case', name: 'NZXT H5 Flow', price: 94, brand: 'NZXT', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { formFactor: ['ATX', 'Micro-ATX', 'Mini-ITX'], maxGPULength: 365 }
    },
    // New Research
    {
        id: 'ca5', type: 'Case', name: 'Fractal Design North XL', price: 179, brand: 'Fractal Design', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { formFactor: ['E-ATX', 'ATX', 'Micro-ATX', 'Mini-ITX'], maxGPULength: 413 }
    },
    {
        id: 'ca6', type: 'Case', name: 'Antec Flux Pro', price: 179, brand: 'Antec', image: 'https://m.media-amazon.com/images/I/71-71-71-71._AC_SL1500_.jpg', link: '',
        specs: { formFactor: ['ATX', 'Micro-ATX', 'Mini-ITX'], maxGPULength: 450 }
    }
];

const allParts = [...cpus, ...motherboards, ...rams, ...gpus, ...storages, ...psus, ...cases];

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS components (
        id TEXT PRIMARY KEY,
        type TEXT NOT NULL,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        brand TEXT,
        image TEXT,
        link TEXT,
        specs TEXT
    )`);

    const stmt = db.prepare("INSERT OR REPLACE INTO components (id, type, name, price, brand, image, link, specs) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");

    allParts.forEach(part => {
        stmt.run(
            part.id,
            part.type,
            part.name,
            part.price,
            part.brand,
            part.image,
            part.link,
            JSON.stringify(part.specs)
        );
    });

    stmt.finalize();

    console.log('Database seeded successfully with ' + allParts.length + ' components.');
});

db.close();
