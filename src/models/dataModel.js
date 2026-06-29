// Data Model Definitions for Material Management System

// Supplier Schema
export const SupplierSchema = {
    id: 'string', // Unique identifier
    name: 'string', // Supplier name
    contact: 'string', // Contact person or email
    phone: 'string', // Phone number
    address: 'string', // Address
    createdAt: 'date', // Creation timestamp
    updatedAt: 'date' // Last update timestamp
};

// Example Supplier
export const exampleSupplier = {
    id: 'sup-001',
    name: 'ABC Supplies Inc.',
    contact: 'John Doe',
    phone: '+1-234-567-8900',
    address: '123 Supply St, City, State 12345',
    createdAt: new Date(),
    updatedAt: new Date()
};

// Unit Schema (Measurement Units)
export const UnitSchema = {
    id: 'string', // Unique identifier
    name: 'string', // Full name (e.g., "Pieces")
    abbreviation: 'string', // Short form (e.g., "pcs")
    createdAt: 'date',
    updatedAt: 'date'
};

// Example Units
export const exampleUnits = [
    { id: 'unit-001', name: 'Pieces', abbreviation: 'pcs', createdAt: new Date(), updatedAt: new Date() },
    { id: 'unit-002', name: 'Kilograms', abbreviation: 'kg', createdAt: new Date(), updatedAt: new Date() },
    { id: 'unit-003', name: 'Liters', abbreviation: 'L', createdAt: new Date(), updatedAt: new Date() }
];

// Material Schema
export const MaterialSchema = {
    id: 'string',
    name: 'string', // Material name
    description: 'string', // Detailed description
    supplierId: 'string', // Reference to Supplier
    unitId: 'string', // Reference to Unit
    cost: 'number', // Unit cost
    minStock: 'number', // Minimum stock level
    createdAt: 'date',
    updatedAt: 'date'
};

// Example Material
export const exampleMaterial = {
    id: 'mat-001',
    name: 'Steel Rod',
    description: 'High-quality steel rod for construction',
    supplierId: 'sup-001',
    unitId: 'unit-001',
    cost: 15.50,
    minStock: 100,
    createdAt: new Date(),
    updatedAt: new Date()
};

// Stock Schema (Inventory Levels)
export const StockSchema = {
    id: 'string',
    materialId: 'string', // Reference to Material
    location: 'string', // Warehouse or location
    quantity: 'number', // Current quantity
    lastUpdated: 'date'
};

// Example Stock
export const exampleStock = {
    id: 'stock-001',
    materialId: 'mat-001',
    location: 'Warehouse A',
    quantity: 250,
    lastUpdated: new Date()
};

// Movement Schema (Stock Movements/Transactions)
export const MovementSchema = {
    id: 'string',
    materialId: 'string', // Reference to Material
    type: 'string', // 'in' or 'out'
    quantity: 'number',
    reason: 'string', // e.g., 'purchase', 'sale', 'adjustment'
    location: 'string',
    date: 'date',
    performedBy: 'string', // User who performed the action
    notes: 'string'
};

// Example Movement
export const exampleMovement = {
    id: 'mov-001',
    materialId: 'mat-001',
    type: 'in',
    quantity: 50,
    reason: 'purchase',
    location: 'Warehouse A',
    date: new Date(),
    performedBy: 'Admin',
    notes: 'Bulk purchase from ABC Supplies'
};

// Requisition Schema (Material Requests)
export const RequisitionSchema = {
    id: 'string',
    materialId: 'string', // Reference to Material
    requestedQuantity: 'number',
    requestedBy: 'string', // User requesting
    department: 'string',
    status: 'string', // 'pending', 'approved', 'rejected', 'fulfilled'
    priority: 'string', // 'low', 'medium', 'high'
    requestedDate: 'date',
    approvedDate: 'date', // Optional
    fulfilledDate: 'date', // Optional
    notes: 'string'
};

// Example Requisition
export const exampleRequisition = {
    id: 'req-001',
    materialId: 'mat-001',
    requestedQuantity: 20,
    requestedBy: 'Engineer John',
    department: 'Construction',
    status: 'pending',
    priority: 'high',
    requestedDate: new Date(),
    notes: 'Urgent need for project X'
};

// Utility function to generate unique IDs
export function generateId(prefix = 'id') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Validation helpers (basic)
export function validateSupplier(supplier) {
    return supplier.name && supplier.contact;
}

export function validateUnit(unit) {
    return unit.name && unit.abbreviation;
}

export function validateMaterial(material) {
    return material.name && material.supplierId && material.unitId && material.cost >= 0;
}

export function validateStock(stock) {
    return stock.materialId && stock.location && stock.quantity >= 0;
}

export function validateMovement(movement) {
    return movement.materialId && ['in', 'out'].includes(movement.type) && movement.quantity > 0;
}

export function validateRequisition(requisition) {
    return requisition.materialId && requisition.requestedQuantity > 0 && requisition.requestedBy;
}