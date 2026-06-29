import React, { useState, useEffect } from 'react';

export default function MaterialForm({ initial = null, onSave, onCancel }) {
    const [form, setForm] = useState({
        name: '',
        qty: '',
        unit: 'pcs',
        location: '',
        supplier: '',
        cost: '',
        desc: ''
    });

    useEffect(() => {
        if (initial) setForm({...initial });
    }, [initial]);

    function update(e) {
        const { name, value } = e.target;
        setForm(prev => ({...prev, [name]: value }));
    }

    function submit(e) {
        e.preventDefault();
        if (!form.name.trim()) return alert('Name is required.');
        onSave({...form, qty: Number(form.qty || 0), cost: Number(form.cost || 0) });
        if (!initial) setForm({ name: '', qty: '', unit: 'pcs', location: '', supplier: '', cost: '', desc: '' });
    }

    return ( <
        form className = "material-form"
        onSubmit = { submit } >
        <
        input name = "name"
        value = { form.name }
        onChange = { update }
        placeholder = "Material name" / >
        <
        div className = "row" >
        <
        input name = "qty"
        value = { form.qty }
        onChange = { update }
        placeholder = "Quantity"
        type = "number" / >
        <
        input name = "unit"
        value = { form.unit }
        onChange = { update }
        placeholder = "Unit" / >
        <
        input name = "cost"
        value = { form.cost }
        onChange = { update }
        placeholder = "Unit cost"
        type = "number"
        step = "0.01" / >
        <
        /div> <
        input name = "location"
        value = { form.location }
        onChange = { update }
        placeholder = "Location" / >
        <
        input name = "supplier"
        value = { form.supplier }
        onChange = { update }
        placeholder = "Supplier" / >
        <
        textarea name = "desc"
        value = { form.desc }
        onChange = { update }
        placeholder = "Notes / description" / >
        <
        div className = "form-actions" >
        <
        button type = "submit" > { initial ? 'Save' : 'Add' } < /button> {
            onCancel && < button type = "button"
            className = "btn-link"
            onClick = { onCancel } > Cancel < /button>} <
                /div> <
                /form>
        );
    }