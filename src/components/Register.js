import React, { useState } from 'react';

const Register = ({ onRegister, onSwitchToLogin }) => {
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('Admin');

    const handleRegister = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        // Handle registration logic here
        console.log('Register attempt:', { fullName, username, email, mobileNumber, password, role });
        // For now, just call onRegister
        onRegister({ fullName, username, email, mobileNumber, password, role });
    };

    const handleCancel = () => {
        setFullName('');
        setUsername('');
        setEmail('');
        setMobileNumber('');
        setPassword('');
        setConfirmPassword('');
        setRole('Admin');
    };

    return ( <
        div style = {
            { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f9fafb' } } >
        <
        div style = {
            { width: '100%', maxWidth: '400px', margin: '0 16px', padding: '40px', background: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', boxSizing: 'border-box' } } >
        <
        h1 style = {
            { textAlign: 'center', marginBottom: '8px' } } > Create New Account < /h1> <
        form onSubmit = { handleRegister } >
        <
        div style = {
            { marginBottom: '16px' } } >
        <
        label htmlFor = "fullName"
        style = {
            { display: 'block', marginBottom: '4px', fontWeight: 'bold' } } > Full Name < /label> <
        input type = "text"
        id = "fullName"
        value = { fullName }
        onChange = {
            (e) => setFullName(e.target.value) }
        required style = {
            { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '16px' } }
        /> <
        /div> <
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
            { marginBottom: '16px' } } >
        <
        label htmlFor = "email"
        style = {
            { display: 'block', marginBottom: '4px', fontWeight: 'bold' } } > Email Address < /label> <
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
            { marginBottom: '16px' } } >
        <
        label htmlFor = "mobileNumber"
        style = {
            { display: 'block', marginBottom: '4px', fontWeight: 'bold' } } > Mobile Number < /label> <
        input type = "tel"
        id = "mobileNumber"
        value = { mobileNumber }
        onChange = {
            (e) => setMobileNumber(e.target.value) }
        required style = {
            { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '16px' } }
        /> <
        /div> <
        div style = {
            { marginBottom: '16px' } } >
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
            { marginBottom: '16px' } } >
        <
        label htmlFor = "confirmPassword"
        style = {
            { display: 'block', marginBottom: '4px', fontWeight: 'bold' } } > Confirm Password < /label> <
        input type = "password"
        id = "confirmPassword"
        value = { confirmPassword }
        onChange = {
            (e) => setConfirmPassword(e.target.value) }
        required style = {
            { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '16px' } }
        /> <
        /div> <
        div style = {
            { marginBottom: '24px' } } >
        <
        label htmlFor = "role"
        style = {
            { display: 'block', marginBottom: '4px', fontWeight: 'bold' } } > Select Role < /label> <
        select id = "role"
        value = { role }
        onChange = {
            (e) => setRole(e.target.value) }
        style = {
            { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '16px' } } >
        <
        option value = "Admin" > Admin < /option> <
        option value = "Store Keeper" > Store Keeper < /option> <
        option value = "Department User" > Department User < /option> <
        /select> <
        /div> <
        div style = {
            { display: 'flex', gap: '12px', marginBottom: '16px' } } >
        <
        button type = "submit"
        style = {
            { flex: 1, padding: '12px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' } } >
        Register <
        /button> <
        button type = "button"
        onClick = { handleCancel }
        style = {
            { flex: 1, padding: '12px', background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' } } >
        Cancel <
        /button> <
        /div> <
        /form> <
        div style = {
            { textAlign: 'center' } } >
        <
        a href = "#"
        onClick = {
            (e) => { e.preventDefault();
                onSwitchToLogin(); } }
        style = {
            { color: '#3b82f6', textDecoration: 'none' } } > Already have an account ? Login here. < /a> <
        /div> <
        /div> <
        /div>
    );
};

export default Register;