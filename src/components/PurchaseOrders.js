import React, { useState } from 'react';

export default function PurchaseOrders() {
	const [purchaseOrders, setPurchaseOrders] = useState([
		{ id: 1, poNumber: 'PO-1012', vendor: 'ABC Suppliers', totalCost: 3000, status: 'Delivered', date: '2026-01-25' },
		{ id: 2, poNumber: 'PO-1011', vendor: 'XYZ Traders', totalCost: 5500, status: 'Approved', date: '2026-01-20' },
		{ id: 3, poNumber: 'PO-1010', vendor: 'XYZ Traders', totalCost: 2450, status: 'Approved', date: '2026-01-15' },
		{ id: 4, poNumber: 'PO-1009', vendor: 'MetalCo', totalCost: 4200, status: 'Pending', date: '2026-01-10' },
		{ id: 5, poNumber: 'PO-1008', vendor: 'FastenIt', totalCost: 1800, status: 'Delivered', date: '2026-01-05' }
	]);

	const [showForm, setShowForm] = useState(false);
	const [formData, setFormData] = useState({
		poNumber: '',
		vendor: '',
		totalCost: '',
		status: 'Pending'
	});

	const getStatusColor = (status) => {
		switch (status) {
			case 'Approved': return { bg: '#dcfce7', text: '#166534', border: '#86efac' };
			case 'Pending': return { bg: '#fef3c7', text: '#92400e', border: '#fcd34d' };
			case 'Delivered': return { bg: '#dbeafe', text: '#1e40af', border: '#bfdbfe' };
			default: return { bg: '#f3f4f6', text: '#374151', border: '#e5e7eb' };
		}
	};

	const handleAddPO = () => {
		if (!formData.poNumber || !formData.vendor || !formData.totalCost) {
			alert('Please fill all fields');
			return;
		}

		const newPO = {
			id: purchaseOrders.length + 1,
			...formData,
			totalCost: parseFloat(formData.totalCost),
			date: new Date().toISOString().split('T')[0]
		};

		setPurchaseOrders([newPO, ...purchaseOrders]);
		setFormData({ poNumber: '', vendor: '', totalCost: '', status: 'Pending' });
		setShowForm(false);
	};

	return (
		<div style={{ padding: 20 }}>
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
				<h2 style={{ margin: 0 }}>Recent Purchase Orders</h2>
				<button
					onClick={() => setShowForm(!showForm)}
					style={{
						background: '#0f172a',
						color: '#fff',
						border: 'none',
						padding: '8px 16px',
						borderRadius: 6,
						cursor: 'pointer',
						fontSize: 14,
						fontWeight: 500
					}}
				>
					+ Create Purchase Order
				</button>
			</div>

			{/* Form */}
			{showForm && (
				<div style={{
					background: '#fff',
					borderRadius: 6,
					padding: 16,
					marginBottom: 20,
					boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
					border: '1px solid #e5e7eb'
				}}>
					<h3 style={{ marginTop: 0, marginBottom: 16 }}>Create New Purchase Order</h3>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 12 }}>
						<input
							placeholder="PO Number (e.g., PO-1013)"
							value={formData.poNumber}
							onChange={(e) => setFormData({ ...formData, poNumber: e.target.value })}
							style={{ padding: 8, borderRadius: 4, border: '1px solid #d1d5db', fontSize: 13 }}
						/>
						<input
							placeholder="Vendor Name"
							value={formData.vendor}
							onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
							style={{ padding: 8, borderRadius: 4, border: '1px solid #d1d5db', fontSize: 13 }}
						/>
						<input
							type="number"
							placeholder="Total Cost (₹)"
							value={formData.totalCost}
							onChange={(e) => setFormData({ ...formData, totalCost: e.target.value })}
							style={{ padding: 8, borderRadius: 4, border: '1px solid #d1d5db', fontSize: 13 }}
						/>
						<select
							value={formData.status}
							onChange={(e) => setFormData({ ...formData, status: e.target.value })}
							style={{ padding: 8, borderRadius: 4, border: '1px solid #d1d5db', fontSize: 13 }}
						>
							<option value="Pending">Pending</option>
							<option value="Approved">Approved</option>
							<option value="Delivered">Delivered</option>
						</select>
					</div>
					<div style={{ display: 'flex', gap: 8 }}>
						<button
							onClick={handleAddPO}
							style={{
								background: '#10b981',
								color: '#fff',
								border: 'none',
								padding: '8px 16px',
								borderRadius: 4,
								cursor: 'pointer',
								fontSize: 13
							}}
						>
							Save PO
						</button>
						<button
							onClick={() => setShowForm(false)}
							style={{
								background: '#e5e7eb',
								color: '#374151',
								border: 'none',
								padding: '8px 16px',
								borderRadius: 4,
								cursor: 'pointer',
								fontSize: 13
							}}
						>
							Cancel
						</button>
					</div>
				</div>
			)}

			{/* Table */}
			<div style={{ background: '#fff', borderRadius: 6, padding: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
				<div style={{ overflowX: 'auto' }}>
					<table style={{ width: '100%', borderCollapse: 'collapse' }}>
						<thead style={{ background: '#f3f4f6' }}>
							<tr>
								<th style={{ textAlign: 'left', padding: 12, fontSize: 13, fontWeight: 600 }}>PO Number</th>
								<th style={{ textAlign: 'left', padding: 12, fontSize: 13, fontWeight: 600 }}>Vendor</th>
								<th style={{ textAlign: 'left', padding: 12, fontSize: 13, fontWeight: 600 }}>Total Cost</th>
								<th style={{ textAlign: 'left', padding: 12, fontSize: 13, fontWeight: 600 }}>Date</th>
								<th style={{ textAlign: 'left', padding: 12, fontSize: 13, fontWeight: 600 }}>Status</th>
								<th style={{ textAlign: 'left', padding: 12, fontSize: 13, fontWeight: 600 }}>Actions</th>
							</tr>
						</thead>
						<tbody>
							{purchaseOrders.map(po => {
								const statusColors = getStatusColor(po.status);
								return (
									<tr key={po.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
										<td style={{ padding: 12, fontSize: 13, fontWeight: 500 }}>{po.poNumber}</td>
										<td style={{ padding: 12, fontSize: 13 }}>{po.vendor}</td>
										<td style={{ padding: 12, fontSize: 13 }}>₹{po.totalCost.toLocaleString()}</td>
										<td style={{ padding: 12, fontSize: 13 }}>{po.date}</td>
										<td style={{ padding: 12 }}>
											<span style={{
												padding: '4px 10px',
												borderRadius: 4,
												fontSize: 12,
												fontWeight: 500,
												background: statusColors.bg,
												color: statusColors.text,
												border: `1px solid ${statusColors.border}`
											}}>
												{po.status}
											</span>
										</td>
										<td style={{ padding: 12 }}>
											<button
												onClick={() => alert('Edit PO: ' + po.poNumber)}
												style={{
													background: 'none',
													border: 'none',
													color: '#3b82f6',
													cursor: 'pointer',
													fontSize: 13,
													marginRight: 8,
													fontWeight: 500
												}}
											>
												Edit
											</button>
											<button
												onClick={() => {
													if (window.confirm('Delete this PO?')) {
														setPurchaseOrders(purchaseOrders.filter(p => p.id !== po.id));
													}
												}}
												style={{
													background: 'none',
													border: 'none',
													color: '#ef4444',
													cursor: 'pointer',
													fontSize: 13,
													fontWeight: 500
												}}
											>
												Delete
											</button>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}
