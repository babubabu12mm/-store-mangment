import React, { useState } from 'react';

const Login = ({ onLogin, onSwitchToRegister, onSwitchToForgotPassword }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Handle login logic here
        console.log('Login attempt:', { username, password });
        // For now, just call onLogin
        onLogin({ username, password });
    };

    const handleClear = () => {
        setUsername('');
        setPassword('');
    };

    return ( <
        div style = {
            { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f9fafb' } } >
        <
        div style = {
            { width: '100%', maxWidth: '400px', margin: '0 16px', padding: '40px', background: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', boxSizing: 'border-box' } } >
        <
        h1 style = {
            { textAlign: 'center', marginBottom: '8px' } } > Inventory Management System < /h1> <
        h2 style = {
            { textAlign: 'center', marginBottom: '24px', color: '#6b7280' } } > Secure User Login < /h2> <
        form onSubmit = { handleLogin } >
        <
        div style = {
            { marginBottom: '16px' } } >
        <
        label htmlFor = "username"
        style = {
            { display: 'block', marginBottom: '4px', fontWeight: 'bold' } } > Username < /label> <
        input type = "text"
        id = "username"
        value = { username }
        onChange = {
            (e) => setUsername(e.target.value) }
        required style = {
            { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '16px' } }
        /> <
        /div> <
        div style = {
            { marginBottom: '24px' } } >
        <
        label htmlFor = "password"
        style = {
            { display: 'block', marginBottom: '4px', fontWeight: 'bold' } } > Password < /label> <
        input type = "password"
        id = "password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        required style = {
            { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '16px' } }
        /> <
        /div> <
        div style = {
            { display: 'flex', gap: '12px', marginBottom: '16px' } } >
        <
        button type = "submit"
        style = {
            { flex: 1, padding: '12px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' } } >
        Login <
        /button> <
        button type = "button"
        onClick = { handleClear }
        style = {
            { flex: 1, padding: '12px', background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' } } >
        Clear <
        /button> <
        /div> <
        /form> <
        div style = {
            { textAlign: 'center', marginBottom: '16px' } } >
        <
        a href = "#"
        onClick = {
            (e) => { e.preventDefault();
                onSwitchToForgotPassword(); } }
        style = {
            { color: '#3b82f6', textDecoration: 'none' } } > Forgot Password ? < /a> <
        /div> <
        div style = {
            { textAlign: 'center' } } >
        <
        a href = "#"
        onClick = {
            (e) => { e.preventDefault();
                onSwitchToRegister(); } }
        style = {
            { color: '#3b82f6', textDecoration: 'none' } } > Create New Account < /a> <
        /div> <
        footer style = {
            { textAlign: 'center', marginTop: '24px', color: '#6b7280', fontSize: '14px' } } > ©2026 Inventory Management System <
        /footer> <
        /div> <
        /div>
    );
};

export default Login;