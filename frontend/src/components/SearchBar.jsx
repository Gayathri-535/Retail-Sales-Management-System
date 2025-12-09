import React from 'react';
import '../styles/SearchBar.css';

export default function SearchBar({ value, onChange }) {
    return (
        <div className="search-container">
            <input
                type="text"
                className="search-input"
                placeholder="Search by Customer Name or Phone..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
            <span className="search-icon">🔍</span>
        </div>
    );
}
