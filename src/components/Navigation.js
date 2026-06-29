import React from 'react';

export default function Navigation({ currentView, onViewChange }) {
    const navItems = [
        { id: 'home', label: 'Home', icon: '🏠' },
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'admin', label: 'Admin', icon: '⚙️' }
    ];

    return ( <
        nav style = {
            {
                display: 'flex',
                gap: 16,
                alignItems: 'center',
                padding: '12px 20px',
                background: '#fff',
                borderBottom: '2px solid #e5e7eb',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }
        } > {
            navItems.map(item => ( <
                button key = { item.id }
                onClick = {
                    () => onViewChange(item.id) }
                style = {
                    {
                        background: currentView === item.id ? '#0f172a' : 'transparent',
                        color: currentView === item.id ? '#fff' : '#0f172a',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: 6,
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: currentView === item.id ? '600' : '500',
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8
                    }
                }
                onMouseOver = {
                    (e) => {
                        if (currentView !== item.id) {
                            e.target.style.background = '#f3f4f6';
                        }
                    }
                }
                onMouseOut = {
                    (e) => {
                        if (currentView !== item.id) {
                            e.target.style.background = 'transparent';
                        }
                    }
                } >
                <
                span > { item.icon } < /span> { item.label } <
                /button>
            ))
        }

        <
        div style = {
            { marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center' } } >
        <
        a href = "#"
        style = {
            { color: '#0f172a', textDecoration: 'none', fontSize: 14, cursor: 'pointer' } } >
        Services <
        /a> <
        a href = "#"
        style = {
            { color: '#0f172a', textDecoration: 'none', fontSize: 14, cursor: 'pointer' } } >
        Tenders <
        /a> <
        /div> <
        /nav>
    );
}