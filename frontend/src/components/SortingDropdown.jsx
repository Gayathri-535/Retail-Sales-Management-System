import React from 'react';
import '../styles/SortingDropdown.css';

export default function SortingDropdown({ onSortChange }) {
    const handleChange = (e) => {
        const [sortBy, sortOrder] = e.target.value.split(':');
        onSortChange({ sortBy, sortOrder: parseInt(sortOrder) });
    };

    return (
        <div className="sorting-container">
            <label>Sort By:</label>
            <select onChange={handleChange} defaultValue="date:-1">
                <option value="date:-1">Date (Newest)</option>
                <option value="quantity:-1">Quantity (High)</option>
                <option value="customerName:1">Name (A-Z)</option>
            </select>
        </div>
    );
}
