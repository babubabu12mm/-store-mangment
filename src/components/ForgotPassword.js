import React, { useState } from 'react';

const ForgotPassword = ({ onSendResetLink, onSwitchToLogin }) => {
    const [email, setEmail] = useState('');

    const handleSendResetLink = (e) => {
        e.preventDefault();
        // Handle send reset link logic here
        console.log('Send reset link attempt:', { email });
        // For now, just call onSendResetLink
        onSendResetLink({ email });
    };

    const handleBackToLogin = () => {
        onSwitchToLogin();
    };

    return ( <
        div style = {
            { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f9fafb' } } >
        <
        div style = {
            { width: '100%', maxWidth: '400px', margin: '0 16px', padding: '40px', background: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', boxSizing: 'border-box' } } >
        <
        h1 style = {
            { textAlign: 'center', marginBottom: '8px' } } > Recover Your Account < /h1> <
        form onSubmit = { handleSendResetLink } >
        <
        div style = {
            { marginBottom: '24px' } } >
        <
        label htmlFor = "email"
        style = {
            { display: 'block', marginBottom: '4px', fontWeight: 'bold' } } > Enter Registered Email < /label> <
        input type = "email"
        id = "email"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value) }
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
        Send Reset Link <
        /button> <
        button type = "button"
        onClick = { handleBackToLogin }
        style = {
            { flex: 1, padding: '12px', background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' } } >
        Back to Login <
        /button> <
        /div> <
        /form> <
        /div> <
        /div>
    );
};

export default ForgotPassword;