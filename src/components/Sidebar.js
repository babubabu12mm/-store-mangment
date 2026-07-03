import React from 'react';

export default function Sidebar({ currentView, onViewChange, collapsed, setCollapsed, isMobile }) {
	const menuItems = [
		{ id: 'dashboard', label: 'Dashboard', icon: '📊' },
		{ id: 'vendors', label: 'Vendors', icon: '🏢' },
		{ id: 'materials', label: 'Materials', icon: '📦' },
		{ id: 'purchase-orders', label: 'Purchase Orders', icon: '📋' },
		{ id: 'receipts', label: 'Receipts', icon: '📄' },
		{ id: 'stock', label: 'Stock', icon: '📈' },
		{ id: 'issues', label: 'Issues', icon: '⚠️' },
		{ id: 'reports', label: 'Reports', icon: '📑' },
		{ id: 'settings', label: 'Settings', icon: '⚙️' }
	];

	return (
		<>
			{isMobile && !collapsed && (
				<div 
					onClick={() => setCollapsed(true)}
					style={{
						position: 'fixed',
						inset: 0,
						background: 'rgba(0, 0, 0, 0.4)',
						zIndex: 998,
						transition: 'opacity 0.3s ease'
					}}
				/>
			)}
			<div style={{
				width: collapsed ? (isMobile ? 0 : 60) : 250,
				background: '#0f172a',
				color: '#fff',
				height: '100vh',
				position: 'fixed',
				left: 0,
				top: 0,
				overflowY: 'auto',
				overflowX: 'hidden',
				transition: 'width 0.3s ease',
				zIndex: 999,
				paddingTop: 60,
				boxShadow: isMobile && !collapsed ? '4px 0 12px rgba(0,0,0,0.15)' : 'none'
			}}>
				{/* Collapse Toggle */}
				{!isMobile && (
					<button
						onClick={() => setCollapsed(!collapsed)}
						style={{
							position: 'absolute',
							top: 16,
							right: 12,
							background: 'rgba(255,255,255,0.1)',
							border: 'none',
							color: '#fff',
							width: 32,
							height: 32,
							borderRadius: 4,
							cursor: 'pointer',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 16
						}}
						title={collapsed ? 'Expand' : 'Collapse'}
					>
						{collapsed ? '→' : '←'}
					</button>
				)}

			{/* Menu Items */}
			<nav style={{ padding: '12px 8px' }}>
				{menuItems.map(item => (
					<button
						key={item.id}
						onClick={() => onViewChange(item.id)}
						style={{
							width: '100%',
							background: currentView === item.id ? 'rgba(255,255,255,0.15)' : 'transparent',
							border: 'none',
							color: currentView === item.id ? '#ffd166' : '#e5e7eb',
							padding: '12px 10px',
							borderRadius: 6,
							cursor: 'pointer',
							marginBottom: 6,
							display: 'flex',
							alignItems: 'center',
							gap: collapsed ? 0 : 10,
							fontSize: 13,
							fontWeight: currentView === item.id ? 600 : 500,
							transition: 'all 0.2s',
							justifyContent: collapsed ? 'center' : 'flex-start',
							borderLeft: currentView === item.id ? '3px solid #ffd166' : '3px solid transparent'
						}}
						onMouseEnter={(e) => {
							if (currentView !== item.id) {
								e.target.style.background = 'rgba(255,255,255,0.08)';
								e.target.style.color = '#fff';
							}
						}}
						onMouseLeave={(e) => {
							if (currentView !== item.id) {
								e.target.style.background = 'transparent';
								e.target.style.color = '#e5e7eb';
							}
						}}
						title={collapsed ? item.label : ''}
					>
						<span style={{ fontSize: 16 }}>{item.icon}</span>
						{!collapsed && <span>{item.label}</span>}
					</button>
				))}
			</nav>

			{/* Footer Info */}
			{!collapsed && (
				<div style={{
					position: 'absolute',
					bottom: 12,
					left: 12,
					right: 12,
					fontSize: 11,
					color: '#9ca3af',
					borderTop: '1px solid rgba(255,255,255,0.1)',
					paddingTop: 12
				}}>
					<div>CWC Store v1.0</div>
					<div>© 2026 All Rights Reserved</div>
				</div>
			)}
		</div>
		</>
	);
}
