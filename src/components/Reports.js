import React, { useState } from 'react';

export default function Reports({ materials, purchaseOrders = [] }) {
	const [timeFilter, setTimeFilter] = useState('30');

	// Mock stock levels data for last 30 days
	const stockData = [
		{ day: 1, value: 850 }, { day: 5, value: 920 }, { day: 10, value: 880 },
		{ day: 15, value: 1050 }, { day: 20, value: 950 }, { day: 25, value: 1100 },
		{ day: 30, value: 1120 }
	];

	// Calculate PO status summary
	const poStatuses = {
		approved: purchaseOrders.filter(po => po.status === 'Approved').length,
		pending: purchaseOrders.filter(po => po.status === 'Pending').length,
		delivered: purchaseOrders.filter(po => po.status === 'Delivered').length
	};

	const maxStockValue = Math.max(...stockData.map(d => d.value));

	return (
		<div style={{ padding: 20 }}>
			<h2 style={{ marginTop: 0 }}>Reports Overview</h2>

			{/* Time Filter */}
			<div style={{ marginBottom: 24 }}>
				<label style={{ marginRight: 16, fontSize: 14 }}>
					<input
						type="radio"
						value="7"
						checked={timeFilter === '7'}
						onChange={(e) => setTimeFilter(e.target.value)}
						style={{ marginRight: 6 }}
					/>
					Last 7 Days
				</label>
				<label style={{ marginRight: 16, fontSize: 14 }}>
					<input
						type="radio"
						value="30"
						checked={timeFilter === '30'}
						onChange={(e) => setTimeFilter(e.target.value)}
						style={{ marginRight: 6 }}
					/>
					Last 30 Days
				</label>
				<label style={{ fontSize: 14 }}>
					<input
						type="radio"
						value="90"
						checked={timeFilter === '90'}
						onChange={(e) => setTimeFilter(e.target.value)}
						style={{ marginRight: 6 }}
					/>
					Last 90 Days
				</label>
			</div>

			<div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 24 }}>
				{/* Stock Levels Chart */}
				<div style={{ background: '#fff', borderRadius: 6, padding: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
					<h3 style={{ marginTop: 0 }}>Stock Levels (Last {timeFilter} Days)</h3>
					<div style={{ height: 300, display: 'flex', alignItems: 'flex-end', gap: 6, paddingBottom: 20 }}>
						{stockData.map((point, idx) => (
							<div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
								<div
									style={{
										width: '100%',
										height: (point.value / maxStockValue) * 250,
										background: 'linear-gradient(180deg, #3b82f6 0%, #1e40af 100%)',
										borderRadius: '4px 4px 0 0',
										transition: 'all 0.3s'
									}}
									onMouseEnter={(e) => {
										e.currentTarget.style.background = 'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)';
										e.currentTarget.style.opacity = '0.8';
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.background = 'linear-gradient(180deg, #3b82f6 0%, #1e40af 100%)';
										e.currentTarget.style.opacity = '1';
									}}
									title={`Day ${point.day}: ${point.value} units`}
								/>
								<small style={{ marginTop: 8, fontSize: 11, color: '#6b7280' }}>Day {point.day}</small>
							</div>
						))}
					</div>
					<div style={{ borderTop: '1px solid #f3f4f6', paddingTop: 12, marginTop: 12, fontSize: 13, color: '#6b7280' }}>
						<div>Average: {(stockData.reduce((a, b) => a + b.value, 0) / stockData.length).toFixed(0)} units</div>
						<div>Peak: {Math.max(...stockData.map(d => d.value))} units (Day {stockData.find(d => d.value === Math.max(...stockData.map(x => x.value))).day})</div>
					</div>
				</div>

				{/* Purchase Orders Status */}
				<div style={{ background: '#fff', borderRadius: 6, padding: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
					<h3 style={{ marginTop: 0 }}>Purchase Orders Status</h3>
					<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
						<StatusCard
							label="Approved"
							value={poStatuses.approved}
							color="#10b981"
							icon="✓"
						/>
						<StatusCard
							label="Pending"
							value={poStatuses.pending}
							color="#f59e0b"
							icon="⏳"
						/>
						<StatusCard
							label="Delivered"
							value={poStatuses.delivered}
							color="#3b82f6"
							icon="📦"
						/>
					</div>
					<div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid #f3f4f6', fontSize: 13 }}>
						<strong>Total POs: {purchaseOrders.length}</strong>
					</div>
				</div>
			</div>

			{/* Detailed Reports */}
			<div style={{ background: '#fff', borderRadius: 6, padding: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
				<h3 style={{ marginTop: 0 }}>Stock Movement Summary</h3>
				<div style={{ overflowX: 'auto' }}>
					<table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
						<thead style={{ background: '#f3f4f6' }}>
							<tr>
								<th style={{ textAlign: 'left', padding: 10 }}>Material</th>
								<th style={{ textAlign: 'left', padding: 10 }}>Beginning Stock</th>
								<th style={{ textAlign: 'left', padding: 10 }}>Received</th>
								<th style={{ textAlign: 'left', padding: 10 }}>Issued</th>
								<th style={{ textAlign: 'left', padding: 10 }}>Ending Stock</th>
								<th style={{ textAlign: 'left', padding: 10 }}>Status</th>
							</tr>
						</thead>
						<tbody>
							{materials.slice(0, 10).map(m => (
								<tr key={m.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
									<td style={{ padding: 10 }}>{m.name}</td>
									<td style={{ padding: 10 }}>{Math.floor(m.qty * 0.9)}</td>
									<td style={{ padding: 10 }}>{Math.floor(m.qty * 0.2)}</td>
									<td style={{ padding: 10 }}>{Math.floor(m.qty * 0.1)}</td>
									<td style={{ padding: 10, fontWeight: 'bold' }}>{m.qty}</td>
									<td style={{ padding: 10 }}>
										<span style={{
											padding: '2px 8px',
											borderRadius: 4,
											fontSize: 11,
											background: m.qty < 50 ? '#fee2e2' : '#dcfce7',
											color: m.qty < 50 ? '#991b1b' : '#166534'
										}}>
											{m.qty < 50 ? 'Low' : 'Normal'}
										</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}

function StatusCard({ label, value, color, icon }) {
	return (
		<div style={{
			display: 'flex',
			justifyContent: 'space-between',
			alignItems: 'center',
			padding: 12,
			background: '#f9fafb',
			borderRadius: 6,
			borderLeft: `3px solid ${color}`
		}}>
			<div>
				<div style={{ fontSize: 12, color: '#6b7280' }}>{label}</div>
				<div style={{ fontSize: 20, fontWeight: 'bold', color }}>{value}</div>
			</div>
			<span style={{ fontSize: 24, opacity: 0.5 }}>{icon}</span>
		</div>
	);
}
