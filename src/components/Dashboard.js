import React from 'react';

export default function Dashboard({ materials, accountsCirculars, isMobile }) {
    // Calculate metrics
    const totalMaterials = materials.length;
    const totalValue = materials.reduce((sum, m) => sum + (m.qty * m.cost), 0);
    const lowStockThreshold = 50;
    const lowStockItems = materials.filter(m => m.qty < lowStockThreshold);
    const uniqueSuppliers = new Set(materials.map(m => m.supplier)).size;
    
    // Calculate today's issues (mock data - can be updated with real data)
    const todayIssues = 5;

    // Get low stock items for alerts
    const alerts = lowStockItems.slice(0, 5).map(m => ({
        name: m.name,
        qty: m.qty,
        unit: m.unit,
        location: m.location
    }));

    return (
        <div style={{ padding: 20 }}>
            <h2 style={{ marginTop: 0, marginBottom: 24 }}>Dashboard Overview</h2>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 32 }}>
                <SummaryCard 
                    title="Total Vendors" 
                    value={uniqueSuppliers} 
                    subtitle="Suppliers"
                    color="#3b82f6"
                    icon="🏢"
                />
                <SummaryCard 
                    title="Total Materials" 
                    value={totalMaterials} 
                    subtitle="Items in Store"
                    color="#10b981"
                    icon="📦"
                />
                <SummaryCard 
                    title="Low Stock Alerts" 
                    value={lowStockItems.length} 
                    subtitle="Action Required"
                    color="#ef4444"
                    icon="⚠️"
                />
                <SummaryCard 
                    title="Today's Issues" 
                    value={todayIssues} 
                    subtitle="Materials Issued"
                    color="#f59e0b"
                    icon="📤"
                />
            </div>

            {/* Metrics Cards */} <
            div style = {
                { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }
            } >
            <
            MetricCard label = "Total Inventory Value" value = { `$${totalValue.toFixed(2)}` }
            color = "#8b5cf6" / >
            <
            /div>

            { /* Charts & Alerts Row */ } <
            div style = {
                { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: 16, marginBottom: 24 }
            } > { /* Stock Levels Chart */ } <
            div style = {
                { background: '#fff', borderRadius: 6, padding: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }
            } >
            <
            h3 style = {
                { marginTop: 0 }
            } > Top 10 Materials by Quantity < /h3> <
            div style = {
                { height: 250, display: 'flex', alignItems: 'flex-end', gap: 4 }
            } > {
                materials.slice(0, 10).map(m => {
                    const maxQty = Math.max(...materials.slice(0, 10).map(x => x.qty));
                    const height = (m.qty / maxQty) * 200;
                    return ( <
                        div key = { m.id }
                        style = {
                            { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }
                        } >
                        <
                        div style = {
                            {
                                width: '100%',
                                height: height,
                                background: m.qty < lowStockThreshold ? '#ef4444' : '#3b82f6',
                                borderRadius: '4px 4px 0 0'
                            }
                        }
                        title = { `${m.name}: ${m.qty}` }
                        /> <
                        small style = {
                            { marginTop: 4, fontSize: 10, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }
                        } > { m.name.split(' ')[0] } <
                        /small> < /
                        div >
                    );
                })
            } <
            /div> < /
            div >

            { /* Low Stock Alerts */ } <
            div style = {
                { background: '#fff', borderRadius: 6, padding: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }
            } >
            <
            h3 style = {
                { marginTop: 0, color: '#ef4444' }
            } > ⚠️ Low Stock Alerts < /h3> <
            div style = {
                { maxHeight: 280, overflowY: 'auto' }
            } > {
                alerts.length ? ( <
                    ul style = {
                        { listStyle: 'none', padding: 0, margin: 0 }
                    } > {
                        alerts.map((item, i) => ( <
                            li key = { i }
                            style = {
                                { padding: 8, borderBottom: '1px solid #f3f4f6', fontSize: 13 }
                            } >
                            <
                            strong > { item.name } < /strong> <
                            div style = {
                                { color: '#6b7280', fontSize: 12 }
                            } > { item.qty } { item.unit } · { item.location } <
                            /div> < /
                            li >
                        ))
                    } <
                    /ul>
                ) : ( <
                    p style = {
                        { color: '#10b981', margin: 0 }
                    } > ✓ All items in stock < /p>
                )
            } <
            /div> < /
            div > <
            /div>

            { /* Materials Summary Table */ } <
            div style = {
                { background: '#fff', borderRadius: 6, padding: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }
            } >
            <
            h3 style = {
                { marginTop: 0 }
            } > Materials Summary < /h3> <
            div style = {
                { overflowX: 'auto' }
            } >
            <
            table style = {
                { width: '100%', borderCollapse: 'collapse', fontSize: 13 }
            } >
            <
            thead style = {
                { background: '#f3f4f6' }
            } >
            <
            tr >
            <
            th style = {
                { textAlign: 'left', padding: 10 }
            } > Material < /th> <
            th style = {
                { textAlign: 'left', padding: 10 }
            } > Qty < /th> <
            th style = {
                { textAlign: 'left', padding: 10 }
            } > Unit < /th> <
            th style = {
                { textAlign: 'left', padding: 10 }
            } > Location < /th> <
            th style = {
                { textAlign: 'left', padding: 10 }
            } > Supplier < /th> <
            th style = {
                { textAlign: 'left', padding: 10 }
            } > Value < /th> <
            th style = {
                { textAlign: 'left', padding: 10 }
            } > Status < /th> < /
            tr > <
            /thead> <
            tbody > {
                materials.slice(0, 15).map(m => ( <
                    tr key = { m.id }
                    style = {
                        { borderBottom: '1px solid #f3f4f6' }
                    } >
                    <
                    td style = {
                        { padding: 10 }
                    } > { m.name } < /td> <
                    td style = {
                        { padding: 10 }
                    } > { m.qty } < /td> <
                    td style = {
                        { padding: 10 }
                    } > { m.unit } < /td> <
                    td style = {
                        { padding: 10 }
                    } > { m.location } < /td> <
                    td style = {
                        { padding: 10 }
                    } > { m.supplier } < /td> <
                    td style = {
                        { padding: 10 }
                    } > $ {
                        (m.qty * m.cost).toFixed(2)
                    } < /td> <
                    td style = {
                        { padding: 10 }
                    } >
                    <
                    span style = {
                        {
                            padding: '2px 8px',
                            borderRadius: 4,
                            fontSize: 11,
                            background: m.qty < lowStockThreshold ? '#fee2e2' : '#dcfce7',
                            color: m.qty < lowStockThreshold ? '#991b1b' : '#166534'
                        }
                    } > { m.qty < lowStockThreshold ? 'Low Stock' : 'In Stock' } <
                    /span> < /
                    td > <
                    /tr>
                ))
            } <
            /tbody> < /
            table > <
            /div> < /
            div > <
            /div>
    );
}

function SummaryCard({ title, value, subtitle, color, icon }) {
	return (
		<div style={{
			background: '#fff',
			borderRadius: 8,
			padding: 20,
			boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
			borderTop: `4px solid ${color}`,
			transition: 'transform 0.2s, box-shadow 0.2s',
			cursor: 'pointer'
		}}
		onMouseEnter={(e) => {
			e.currentTarget.style.transform = 'translateY(-2px)';
			e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
		}}
		onMouseLeave={(e) => {
			e.currentTarget.style.transform = 'translateY(0)';
			e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
		}}
		>
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
				<div>
					<div style={{ color: '#6b7280', fontSize: 12, fontWeight: 500, marginBottom: 4 }}>{title}</div>
					<div style={{ fontSize: 32, fontWeight: 'bold', color }}>{value}</div>
				</div>
				<span style={{ fontSize: 32 }}>{icon}</span>
			</div>
			<div style={{ color: '#9ca3af', fontSize: 12 }}>{subtitle}</div>
		</div>
	);
}

function MetricCard({ label, value, color }) {
    return ( <
        div style = {
            {
                background: '#fff',
                borderRadius: 6,
                padding: 16,
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                borderLeft: `4px solid ${color}`
            }
        } >
        <
        div style = {
            { color: '#6b7280', fontSize: 12, marginBottom: 8 }
        } > { label } < /div> <
        div style = {
            { fontSize: 28, fontWeight: 'bold', color }
        } > { value } <
        /div> < /
        div >
    );
}