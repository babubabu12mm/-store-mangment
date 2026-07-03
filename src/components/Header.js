import React, { useState } from 'react';

export default function Header({ alertCount, alerts, isAdminMode, view, onViewChange, isMobile, onToggleSidebar }) {
	const [showNotifications, setShowNotifications] = useState(false);
	const [showProfile, setShowProfile] = useState(false);

	return (
		<header style={{ 
			padding: '12px 20px', 
			background: '#fff', 
			borderBottom: '1px solid #e5e7eb',
			boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
			display: 'flex',
			justifyContent: 'space-between',
			alignItems: 'center'
		}}>
			<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
				{isMobile && (
					<button
						onClick={onToggleSidebar}
						style={{
							background: 'none',
							border: 'none',
							fontSize: 24,
							cursor: 'pointer',
							padding: '4px 8px',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							color: '#0f172a'
						}}
						aria-label="Toggle Sidebar"
					>
						☰
					</button>
				)}
				<div>
					<h1 style={{ margin: 0, fontSize: isMobile ? 15 : 18, fontWeight: 600 }}>
						📦 {isMobile ? 'Store Management' : 'Inventory / Store Management System'}
					</h1>
					<div style={{ color: '#6b7280', fontSize: isMobile ? 10 : 12, marginTop: 2 }}>
						Central Warehousing Corporation — Navratna PSU
					</div>
				</div>
			</div>

			<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
				{/* Notifications */}
				<div style={{ position: 'relative' }}>
					<button
						onClick={() => setShowNotifications(!showNotifications)}
						style={{
							background: 'none',
							border: 'none',
							cursor: 'pointer',
							fontSize: 20,
							position: 'relative'
						}}
						title="Notifications"
					>
						🔔
						{alertCount > 0 && (
							<span style={{
								position: 'absolute',
								top: -8,
								right: -8,
								background: '#ef4444',
								color: '#fff',
								borderRadius: '50%',
								width: 20,
								height: 20,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: 12,
								fontWeight: 'bold'
							}}>
								{alertCount}
							</span>
						)}
					</button>

					{showNotifications && (
						<div style={{
							position: 'absolute',
							right: 0,
							top: 40,
							background: '#fff',
							borderRadius: 6,
							boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
							minWidth: 300,
							zIndex: 1000
						}}>
							<div style={{ padding: 12, borderBottom: '1px solid #f3f4f6' }}>
								<h4 style={{ margin: 0, fontSize: 14 }}>Alerts ({alertCount})</h4>
							</div>
							<div style={{ maxHeight: 300, overflowY: 'auto' }}>
								{alerts.map(alert => (
									<div key={alert.id} style={{
										padding: 12,
										borderBottom: '1px solid #f3f4f6',
										fontSize: 13
									}}>
										<div style={{
											display: 'flex',
											alignItems: 'center',
											gap: 8,
											marginBottom: 4
										}}>
											<span style={{
												width: 8,
												height: 8,
												borderRadius: '50%',
												background: alert.type === 'warning' ? '#f59e0b' : alert.type === 'info' ? '#3b82f6' : '#10b981'
											}} />
											<strong>{alert.message}</strong>
										</div>
										<div style={{ color: '#6b7280', fontSize: 11 }}>
											{alert.time}
										</div>
									</div>
								))}
							</div>
						</div>
					)}
				</div>

				{/* User Profile */}
				<div style={{ position: 'relative' }}>
					<button
						onClick={() => setShowProfile(!showProfile)}
						style={{
							background: '#0f172a',
							color: '#fff',
							border: 'none',
							padding: '6px 12px',
							borderRadius: 6,
							cursor: 'pointer',
							fontSize: 13,
							fontWeight: 500,
							display: 'flex',
							alignItems: 'center',
							gap: 8
						}}
					>
						👤 Admin
						<span>{showProfile ? '▲' : '▼'}</span>
					</button>

					{showProfile && (
						<div style={{
							position: 'absolute',
							right: 0,
							top: 40,
							background: '#fff',
							borderRadius: 6,
							boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
							minWidth: 200,
							zIndex: 1000
						}}>
							<div style={{ padding: 12 }}>
								<div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Admin User</div>
								<div style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
									admin@cwc.gov.in
								</div>
								<div style={{ borderTop: '1px solid #f3f4f6', paddingTop: 8 }}>
									<button
										onClick={() => {
											alert('Admin Mode: ' + (isAdminMode ? 'ON' : 'OFF'));
											setShowProfile(false);
										}}
										style={{
											width: '100%',
											background: 'none',
											border: 'none',
											padding: '6px 0',
											textAlign: 'left',
											cursor: 'pointer',
											fontSize: 13,
											color: '#0f172a'
										}}
									>
										⚙️ Settings
									</button>
									<button
										onClick={() => {
											alert('Logged out');
											setShowProfile(false);
										}}
										style={{
											width: '100%',
											background: 'none',
											border: 'none',
											padding: '6px 0',
											textAlign: 'left',
											cursor: 'pointer',
											fontSize: 13,
											color: '#ef4444'
										}}
									>
										🚪 Logout
									</button>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</header>
	);
}
