import React from 'react';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';

export default function MaterialList({ materials, onEdit, onDelete }) {
    if (!materials.length) return <p className = "empty" > No materials found. < /p>;
    return ( <
        ul className = "materials" > {
            materials.map(m => ( <
                li key = { m.id }
                className = "material" >
                <
                div className = "meta" >
                <
                strong > { m.name } < /strong> <
                div className = "small" > { m.supplier }• { m.location } < /div> <
                div className = "desc" > { m.desc } < /div> <
                /div>

                <
                div className = "right" >
                <
                div className = "qty" > { m.qty } { m.unit } < /div> <
                div className = "cost" > $ { Number(m.cost).toFixed(2) } < /div> <
                div className = "actions" >
                <
                button className = "icon"
                title = "Edit"
                onClick = {
                    () => onEdit(m) } > < FiEdit2 / > < /button> <
                button className = "icon danger"
                title = "Delete"
                onClick = {
                    () => onDelete(m.id) } > < FiTrash2 / > < /button> <
                /div> <
                /div> <
                /li>
            ))
        } <
        /ul>
    );
}