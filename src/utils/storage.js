const KEYS = {
    materials: 'ingineer_store_materials_v1',
    suppliers: 'ingineer_store_suppliers_v1',
    units: 'ingineer_store_units_v1',
    stocks: 'ingineer_store_stocks_v1',
    movements: 'ingineer_store_movements_v1',
    requisitions: 'ingineer_store_requisitions_v1'
};

// Generic load function
function loadData(key) {
    try {
        const json = localStorage.getItem(key);
        return json ? JSON.parse(json) : [];
    } catch {
        return [];
    }
}

// Generic save function
function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch {}
}

// Materials
export function loadMaterials() {
    try {
        const stored = localStorage.getItem('materials');
        return stored ? JSON.parse(stored) : [];
    } catch (err) {
        console.error('Error loading materials:', err);
        return [];
    }
}

export function saveMaterials(materials) {
    try {
        localStorage.setItem('materials', JSON.stringify(materials));
    } catch (err) {
        console.error('Error saving materials:', err);
    }
}

// Suppliers
export function loadSuppliers() {
    return loadData(KEYS.suppliers);
}

export function saveSuppliers(list) {
    saveData(KEYS.suppliers, list);
}

// Units
export function loadUnits() {
    return loadData(KEYS.units);
}

export function saveUnits(list) {
    saveData(KEYS.units, list);
}

// Stocks
export function loadStocks() {
    return loadData(KEYS.stocks);
}

export function saveStocks(list) {
    saveData(KEYS.stocks, list);
}

// Movements
export function loadMovements() {
    return loadData(KEYS.movements);
}

export function saveMovements(list) {
    saveData(KEYS.movements, list);
}

// Requisitions
export function loadRequisitions() {
    return loadData(KEYS.requisitions);
}

export function saveRequisitions(list) {
    saveData(KEYS.requisitions, list);
}