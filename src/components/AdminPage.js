import React from 'react';

export default function AdminPage({ materials, accountsCirculars, isAdminMode, setIsAdminMode, onDelete, onDeleteCircular }) {
	const exportCircularsCSV = () => {
		const rows = [
			['Sr.No.', 'Date', 'Description'],
			...accountsCirculars.map(c => [c.id, c.date, c.title])
		];
		const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
		const blob = new Blob([csv], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'accounts_circulars.csv';
		a.click();
		URL.revokeObjectURL(url);
	};

	const exportMaterialsCSV = () => {
		const rows = [
			['ID', 'Name', 'Qty', 'Unit', 'Location', 'Supplier', 'Cost', 'Description'],
			...materials.map(m => [m.id, m.name, m.qty, m.unit, m.location, m.supplier, m.cost, m.desc])
		];
		const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
		const blob = new Blob([csv], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'materials.csv';
		a.click();
		URL.revokeObjectURL(url);
	};

	const clearAllCirculars = () => {
		if (!window.confirm('Clear all accounts circulars?')) return;
		// Implementation depends on parent state management
	};

	const clearAllMaterials = () => {
		if (!window.confirm('Clear all materials?')) return;
		// Implementation depends on parent state management
	};

	return (
		<div style={{ padding: 20 }}>
			<h2>Admin Panel</h2>
			<div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
				<label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
					<input type="checkbox" checked={isAdminMode} onChange={e => setIsAdminMode(e.target.checked)} />
					Enable admin edit mode
				</label>
				<button onClick={exportMaterialsCSV} style={{ padding: '6px 10px' }}>Export Materials</button>
				<button onClick={exportCircularsCSV} style={{ padding: '6px 10px' }}>Export Circulars</button>
				<button onClick={clearAllMaterials} style={{ padding: '6px 10px' }}>Clear Materials</button>
				<button onClick={clearAllCirculars} style={{ padding: '6px 10px' }}>Clear Circulars</button>
			</div>

			<section style={{ marginTop: 12 }}>
				<h3>Materials {isAdminMode ? <small style={{ color: '#0f172a' }}>(admin)</small> : null}</h3>
				<div style={{ overflowX: 'auto', background: '#fff', borderRadius: 6, padding: 8, marginBottom: 12 }}>
					<table style={{ width: '100%', borderCollapse: 'collapse' }}>
						<thead style={{ background: '#f3f4f6' }}>
							<tr>
								<th style={{ textAlign: 'left', padding: 8 }}>Name</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Qty</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Unit</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Location</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Supplier</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Cost</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Actions</th>
							</tr>
						</thead>
						<tbody>
							{materials.map(mat => (
								<tr key={mat.id}>
									<td style={{ padding: 8 }}>{mat.name}</td>
									<td style={{ padding: 8 }}>{mat.qty}</td>
									<td style={{ padding: 8 }}>{mat.unit}</td>
									<td style={{ padding: 8 }}>{mat.location}</td>
									<td style={{ padding: 8 }}>{mat.supplier}</td>
									<td style={{ padding: 8 }}>{mat.cost}</td>
									<td style={{ padding: 8 }}>
										{isAdminMode ? (
											<button onClick={() => onDelete(mat.id)} style={{ padding: '4px 8px' }}>Delete</button>
										) : (
											<span style={{ color: '#6b7280' }}>Admin only</span>
										)}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<h3>Accounts Circulars</h3>
				<div style={{ overflowX: 'auto', background: '#fff', borderRadius: 6, padding: 8 }}>
					<table style={{ width: '100%', borderCollapse: 'collapse' }}>
						<thead style={{ background: '#f3f4f6' }}>
							<tr>
								<th style={{ textAlign: 'left', padding: 8 }}>Sr.No.</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Date</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Description</th>
								<th style={{ textAlign: 'left', padding: 8 }}>Actions</th>
							</tr>
						</thead>
						<tbody>
							{accountsCirculars.map(row => (
								<tr key={row.id}>
									<td style={{ padding: 8 }}>{row.id}</td>
									<td style={{ padding: 8 }}>{row.date}</td>
									<td style={{ padding: 8 }}>{row.title}</td>
									<td style={{ padding: 8 }}>
										{isAdminMode ? (
											<button onClick={() => onDeleteCircular(row.id)} style={{ padding: '4px 8px' }}>Delete</button>
										) : (
											<span style={{ color: '#6b7280' }}>Admin only</span>
										)}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	);
}
