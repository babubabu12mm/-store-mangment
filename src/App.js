import React, { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import MaterialForm from './components/MaterialForm';
import MaterialList from './components/MaterialList';
import Dashboard from './components/Dashboard';
import Navigation from './components/Navigation';
import AdminPage from './components/AdminPage';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Reports from './components/Reports';
import PurchaseOrders from './components/PurchaseOrders';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import { loadMaterials, saveMaterials } from './utils/storage';
import { Analytics } from '@vercel/analytics/react';
import './App.css';

const SAMPLE = [
    { id: uuidv4(), name: 'Steel Rod', qty: 120, unit: 'pcs', location: 'Rack A1', supplier: 'MetalCo', cost: 5.5, desc: 'Grade A' },
    { id: uuidv4(), name: 'Bolt M8', qty: 1000, unit: 'pcs', location: 'Bin B3', supplier: 'FastenIt', cost: 0.12, desc: 'Hex head' }
];

const TICKER_ITEMS = [
    'Direct Recruitment-2025',
    'Recruitment of Young Professionals-2025',
    'Recruitment on Deputation basis',
    'Central Warehousing Corporation has been accorded with the status of "Navratna".',
    'Usage of Bill tracking system for downloading TDS certificates by vendors/contractors/suppliers/consultants etc.',
    'Dial Toll Free No. 1800-313-0026 - Pest Control Services.',
    'CWC has launched WEE@CWC — Warehousing for Everyone Everywhere, a Warehousing Aggregator for hiring Private Warehouses across PAN India.',
    "Vendors may use CWC's Bill Tracking System (BTS) to submit bills/invoices directly.",
    'Agnipath Yojana — Golden opportunity to serve the country, become an Agniveer',
    'Integrity Pledge — Vigilance Awareness Week 2025',
    'Public Notice for Bidders/Prospective Bidders for participating in tenders floated by CWC.'
];

function NewsTicker({ interval = 4000 }) {
    const [index, setIndex] = useState(0);
    useEffect(() => {
        const len = TICKER_ITEMS.length;
        if (!len) return;
        const t = setInterval(() => setIndex(i => (i + 1) % len), interval);
        return () => clearInterval(t);
    }, [interval]);
    if (!TICKER_ITEMS.length) return null;
    return ( <
        div style = {
            { background: '#0f172a', color: '#fff', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: 13 }
        } >
        <
        strong style = {
            { color: '#ffd166' }
        } > Notice < /strong> <
        div style = {
            { flex: 1 }
        } > { TICKER_ITEMS[index] } < /div> < /
        div >
    );
}

export default function App() {
    const [materials, setMaterials] = useState([]);
    const [editing, setEditing] = useState(null);
    const [query, setQuery] = useState('');
    const [circularQuery, setCircularQuery] = useState('');
    const [view, setView] = useState('login');
    const [isAdminMode, setIsAdminMode] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentPage, setCurrentPage] = useState('login');
    const [accountsCirculars, setAccountsCirculars] = useState([
        { id: 1, date: '11.08.2023', title: 'Accounting circular 81 - Accounting Heads of booking Income at Integrated Rail Terminal (IRT)Kalamboli through SAMO' },
        { id: 2, date: '10.08.2023', title: 'Accounting circular 80 - SOP for accounting of accrued Income and creation of liability/provision for expenses' },
        { id: 3, date: '16.02.2022', title: 'Accounting Circular No # 74 - Review and modification in Chart of Reserve for doubtful debts' },
        { id: 4, date: '07.03.2023', title: 'Accounting circular 76 - Accounting of Fixed Deposit Receipts received from Contractors' },
        { id: 5, date: '22.06.2023', title: 'INSURANCE CIRCULAR NO. # 06 - Instructions for proportionate premium per month rate' }
    ]);
    const [editingCircular, setEditingCircular] = useState(null);
    const [circularForm, setCircularForm] = useState({ date: '', title: '' });

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            const mobileCheck = window.innerWidth < 768;
            setIsMobile(mobileCheck);
            if (mobileCheck) {
                setSidebarCollapsed(true);
            } else {
                setSidebarCollapsed(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const stored = loadMaterials();
        setMaterials(stored.length ? stored : SAMPLE);
    }, []);

    useEffect(() => {
        saveMaterials(materials);
    }, [materials]);

    useEffect(() => {
        if (editingCircular) {
            setCircularForm({ date: editingCircular.date, title: editingCircular.title });
        } else {
            setCircularForm({ date: '', title: '' });
        }
    }, [editingCircular]);

    function handleAdd(data) {
        const newMat = {...data, id: uuidv4() };
        setMaterials([newMat, ...materials]);
    }

    function handleUpdate(id, data) {
        setMaterials(materials.map(m => m.id === id ? {...m, ...data } : m));
        setEditing(null);
    }

    function handleDelete(id) {
        if (!window.confirm('Delete this material?')) return;
        setMaterials(materials.filter(m => m.id !== id));
    }

    function handleAddCircular(data) {
        const nextId = accountsCirculars.length ? Math.max(...accountsCirculars.map(c => c.id)) + 1 : 1;
        setAccountsCirculars(prev => [{ id: nextId, date: data.date, title: data.title }, ...prev]);
        setCircularForm({ date: '', title: '' });
        setEditingCircular(null);
    }

    function handleUpdateCircular(id, data) {
        setAccountsCirculars(prev => prev.map(c => c.id === id ? {...c, ...data } : c));
        setEditingCircular(null);
        setCircularForm({ date: '', title: '' });
    }

    function handleDeleteCircular(id) {
        if (!window.confirm('Delete this circular?')) return;
        setAccountsCirculars(prev => prev.filter(c => c.id !== id));
        if (editingCircular && editingCircular.id === id) {
            setEditingCircular(null);
            setCircularForm({ date: '', title: '' });
        }
    }

    const filteredCirculars = accountsCirculars.filter(c =>
        `${c.date} ${c.title}`.toLowerCase().includes(circularQuery.toLowerCase())
    );

    const filtered = materials.filter(m =>
        `${m.name} ${m.supplier} ${m.location} ${m.desc}`.toLowerCase().includes(query.toLowerCase())
    );

    // Calculate alerts
    const lowStockCount = materials.filter(m => m.qty < 50).length;
    const alerts = [
        { id: 1, type: 'warning', message: `${lowStockCount} items low in stock`, time: 'Just now' },
        { id: 2, type: 'info', message: '3 new circulars added', time: '2 hours ago' },
        { id: 3, type: 'success', message: 'All purchase orders delivered', time: '1 day ago' }
    ];

    if (!isLoggedIn) {
        if (currentPage === 'login') {
            return <Login onLogin = {
                () => setIsLoggedIn(true) }
            onSwitchToRegister = {
                () => setCurrentPage('register') }
            onSwitchToForgotPassword = {
                () => setCurrentPage('forgotPassword') }
            />;
        }
        if (currentPage === 'register') {
            return <Register onRegister = {
                () => setCurrentPage('login') }
            onSwitchToLogin = {
                () => setCurrentPage('login') }
            />;
        }
        if (currentPage === 'forgotPassword') {
            return <ForgotPassword onSendResetLink = {
                () => setCurrentPage('login') }
            onSwitchToLogin = {
                () => setCurrentPage('login') }
            />;
        }
    }

    return ( <
            div className = "app" >
            <
            a href = "#main"
            style = {
                { position: 'absolute', left: -9999, top: 'auto' }
            } > Skip to main Content < /a> <
            NewsTicker / >

            <
            Header alertCount = { lowStockCount }
            alerts = { alerts }
            isAdminMode = { isAdminMode }
            view = { view }
            onViewChange = { setView }
            isMobile = { isMobile }
            onToggleSidebar = { () => setSidebarCollapsed(!sidebarCollapsed) }
            />

            <
            div style = {
                { display: 'flex' }
            } >
            <
            Sidebar currentView = { view }
            onViewChange = { setView }
            collapsed = { sidebarCollapsed }
            setCollapsed = { setSidebarCollapsed }
            isMobile = { isMobile }
            />

            <
            main style = {
                { 
                    marginLeft: isMobile ? 0 : (sidebarCollapsed ? 60 : 250), 
                    width: isMobile ? '100%' : (sidebarCollapsed ? 'calc(100% - 60px)' : 'calc(100% - 250px)'), 
                    minHeight: '100vh', 
                    background: '#f9fafb',
                    transition: 'margin-left 0.3s ease, width 0.3s ease'
                }
            } > {
                view === 'dashboard' && ( <
                    Dashboard materials = { materials }
                    accountsCirculars = { accountsCirculars }
                    isMobile = { isMobile }
                    />
                )
            }

            {
                view === 'vendors' && ( <
                    div style = {
                        { padding: 20 }
                    } >
                    <
                    h2 > Vendors Management < /h2> <
                    p > Vendors list and management coming soon... < /p> < /
                    div >
                )
            }

            {
                view === 'materials' && ( <
                    >
                    <
                    Navigation currentView = { view }
                    onViewChange = { setView }
                    /> <
                    section className = "controls"
                    style = {
                        { display: 'flex', gap: 20, padding: 20 }
                    } >
                    <
                    div style = {
                        { flex: 1 }
                    } >
                    <
                    div className = "search" >
                    <
                    input placeholder = "Search materials, vendors, purchase orders…"
                    value = { query }
                    onChange = { e => setQuery(e.target.value) }
                    style = {
                        { padding: '10px 12px', borderRadius: 6, border: '1px solid #d1d5db', width: '100%', fontSize: 14 }
                    }
                    /> < /
                    div > <
                    div className = "new-form"
                    style = {
                        { marginTop: 12 }
                    } >
                    <
                    MaterialForm onSave = { handleAdd }
                    /> < /
                    div > <
                    /div> <
                    aside style = {
                        { width: 320 }
                    } >
                    <
                    div style = {
                        { background: '#fff', padding: 12, borderRadius: 6, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }
                    } >
                    <
                    h4 style = {
                        { marginTop: 0 }
                    } > Quick Links < /h4> <
                    ul style = {
                        { paddingLeft: 18 }
                    } >
                    <
                    li > Bill Tracking System(BTS) < /li> <
                    li > WEE @CWC < /li> <
                    li > Pest Control Services < /li> <
                    li > Recruitment Notices < /li> < /
                    ul > <
                    /div> < /
                    aside > <
                    /section> <
                    div style = {
                        { padding: '0 20px 20px' }
                    } >
                    <
                    MaterialList materials = { filtered }
                    onEdit = { mat => setEditing(mat) }
                    onDelete = { handleDelete }
                    /> < /
                    div > <
                    />
                )
            }

            {
                view === 'purchase-orders' && ( <
                    PurchaseOrders / >
                )
            }

            {
                view === 'receipts' && ( <
                    div style = {
                        { padding: 20 }
                    } >
                    <
                    h2 > Receipts < /h2> <
                    p > Receipts management coming soon... < /p> < /
                    div >
                )
            }

            {
                view === 'stock' && ( <
                    div style = {
                        { padding: 20 }
                    } >
                    <
                    h2 > Stock Management < /h2> <
                    p > Stock management coming soon... < /p> < /
                    div >
                )
            }

            {
                view === 'issues' && ( <
                    div style = {
                        { padding: 20 }
                    } >
                    <
                    h2 > Issues < /h2> <
                    p > Issues tracking coming soon... < /p> < /
                    div >
                )
            }

            {
                view === 'reports' && ( <
                    Reports materials = { materials }
                    purchaseOrders = {
                        []
                    }
                    />
                )
            }

            {
                view === 'settings' && ( <
                    AdminPage materials = { materials }
                    accountsCirculars = { accountsCirculars }
                    isAdminMode = { isAdminMode }
                    setIsAdminMode = { setIsAdminMode }
                    onDelete = { handleDelete }
                    onDeleteCircular = { handleDeleteCircular }
                    />
                )
            }

            {
                view === 'home' && ( <
                        div style = {
                            { padding: '0 20px 20px' }
                        }
                        id = "main" >
                        <
                        section style = {
                            { marginTop: 24 }
                        } >
                        <
                        h2 > Accounts Circular < /h2> <
                        div style = {
                            { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }
                        } >
                        <
                        div style = {
                            { display: 'flex', gap: 8 }
                        } >
                        <
                        input type = "search"
                        placeholder = "Search circulars..."
                        value = { circularQuery }
                        onChange = { e => setCircularQuery(e.target.value) }
                        style = {
                            { padding: 8, borderRadius: 6, border: '1px solid #d1d5db', width: 260 }
                        }
                        /> < /
                        div >

                        <
                        div style = {
                            { minWidth: 360, background: '#fff', padding: 8, borderRadius: 6, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }
                        } >
                        <
                        div style = {
                            { display: 'flex', gap: 8 }
                        } >
                        <
                        input placeholder = "Date (dd.mm.yyyy)"
                        value = { circularForm.date }
                        onChange = { e => setCircularForm(prev => ({...prev, date: e.target.value })) }
                        style = {
                            { padding: 6, borderRadius: 4, border: '1px solid #d1d5db', flex: '0 0 130px' }
                        }
                        /> <
                        input placeholder = "Description"
                        value = { circularForm.title }
                        onChange = { e => setCircularForm(prev => ({...prev, title: e.target.value })) }
                        style = {
                            { padding: 6, borderRadius: 4, border: '1px solid #d1d5db', flex: 1 }
                        }
                        /> {
                        editingCircular ? (
                            isAdminMode ? ( <
                                >
                                <
                                button onClick = {
                                    () => handleUpdateCircular(editingCircular.id, circularForm)
                                }
                                style = {
                                    { padding: '6px 10px' }
                                } > Update < /button> <
                                button onClick = {
                                    () => {
                                        setEditingCircular(null);
                                        setCircularForm({ date: '', title: '' });
                                    }
                                }
                                style = {
                                    { padding: '6px 10px' }
                                } > Cancel < /button> < / >
                            ) : ( <
                                div style = {
                                    { color: '#6b7280', fontSize: 13, padding: '6px 10px' }
                                } > Enable admin mode to update < /div>
                            )
                        ) : (
                            isAdminMode ? ( <
                                button onClick = {
                                    () => handleAddCircular(circularForm)
                                }
                                style = {
                                    { padding: '6px 10px' }
                                } > Add < /button>
                            ) : ( <
                                div style = {
                                    { color: '#6b7280', fontSize: 13, padding: '6px 10px' }
                                } > Admin mode required to add < /div>
                            )
                        )
                    } <
                    /div> < /
                div > <
                    /div>

                <
                div style = {
                        { overflowX: 'auto', background: '#fff', borderRadius: 6, padding: 8 }
                    } >
                    <
                    table style = {
                        { width: '100%', borderCollapse: 'collapse' }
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
                    } > Sr.No. < /th> <
                th style = {
                    { textAlign: 'left', padding: 10 }
                } > Date < /th> <
                th style = {
                    { textAlign: 'left', padding: 10 }
                } > Description < /th> <
                th style = {
                    { textAlign: 'left', padding: 10 }
                } > Actions < /th> < /
                tr > <
                    /thead> <
                tbody > {
                        filteredCirculars.map(row => ( <
                            tr key = { row.id } >
                            <
                            td style = {
                                { padding: 10 }
                            } > { row.id } < /td> <
                            td style = {
                                { padding: 10 }
                            } > { row.date } < /td> <
                            td style = {
                                { padding: 10 }
                            } > { row.title } < /td> <
                            td style = {
                                { padding: 10 }
                            } > {
                                isAdminMode ? ( <
                                    >
                                    <
                                    button onClick = {
                                        () => setEditingCircular(row)
                                    }
                                    style = {
                                        { marginRight: 8, padding: '4px 8px' }
                                    } > Edit < /button> <
                                    button onClick = {
                                        () => handleDeleteCircular(row.id)
                                    }
                                    style = {
                                        { padding: '4px 8px' }
                                    } > Delete < /button> < / >
                                ) : ( <
                                    span style = {
                                        { color: '#6b7280', fontSize: 13 }
                                    } > Admin only < /span>
                                )
                            } <
                            /td> < /
                            tr >
                        ))
                    } <
                    /tbody> < /
                table > <
                    /div> < /
                section > <
                    /div>
            )
        } <
        /main> < /
    div >

        {
            editing && ( <
                div className = "modal" >
                <
                div className = "modal-content" >
                <
                h3 > Edit material < /h3> <
                MaterialForm initial = { editing }
                onSave = { data => handleUpdate(editing.id, data) }
                onCancel = {
                    () => setEditing(null)
                }
                /> < /
                div > <
                /div>
            )
        }

    <
    footer style = {
            { padding: 12, textAlign: 'center', color: '#6b7280', marginLeft: 250 }
        } >
        <
        small > Data stored locally in your browser(localStorage).Central Warehousing Corporation— Updated on: 29 - 01 - 2026 < /small> < /
    footer >
    <Analytics /> <
        /div>
);
}
