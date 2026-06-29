const { db } = require('./db');

const initializeSampleData = () => {
db.serialize(() => {
    // Insert locations
    const locations = [
        { name: 'Main Warehouse', address: '123 Industrial St' },
        { name: 'Shop Floor A', address: 'Building A' },
        { name: 'Shop Floor B', address: 'Building B' }
    ];

    locations.forEach(loc => {
        db.run(
            `INSERT OR IGNORE INTO locations (name, address) VALUES (?, ?)`, [loc.name, loc.address]
        );
    });

    // Insert units
    const units = [
        `INSERT INTO materials (sku, name, unit_id, reorder_level, safety_stock, lead_time_days)
         VALUES (?, ?, ?, ?, ?, ?)`, [m.sku, m.name, m.unit_id, m.reorder_level, m.safety_stock, 5],
        function() {
            // Insert initial stock
            const quantity = Math.floor(Math.random() * 600) + 100;
            db.run(
                `INSERT INTO stock (location_id, material_id, quantity) VALUES ('main_warehouse', ?, ?)`, [this.lastID, quantity]
            );
        }
    );
});

console.log('Sample data inserted successfully!');
});
};

sampleData();