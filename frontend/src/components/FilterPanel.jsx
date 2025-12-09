import React, { useState, useEffect } from 'react';
import '../styles/FilterPanel.css';

export default function FilterPanel({ onFilterChange, filterOptions = {} }) {
    const [filters, setFilters] = useState({
        region: [],
        gender: [],
        ageMin: '',
        ageMax: '',
        category: [],
        paymentMethod: [],
        dateFrom: '',
        dateTo: ''
    });

    const handleMultiSelect = (name, value) => {
        setFilters(prev => ({
            ...prev,
            [name]: prev[name].includes(value)
                ? prev[name].filter(v => v !== value)
                : [...prev[name], value]
        }));
    };

    const handleInput = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    useEffect(() => {
        onFilterChange(filters);
    }, [filters]);

    const clearFilters = () => {
        setFilters({
            region: [],
            gender: [],
            ageMin: '',
            ageMax: '',
            category: [],
            paymentMethod: [],
            dateFrom: '',
            dateTo: ''
        });
    };

    return (
        <div className="filter-panel">
            <div className="filter-header">
                <h3>Filters</h3>
                <button className="clear-btn" onClick={clearFilters}>Clear</button>
            </div>

            {filterOptions.regions && (
                <div className="filter-group">
                    <label>Region</label>
                    {filterOptions.regions.map(r => (
                        <label key={r} className="checkbox">
                            <input
                                type="checkbox"
                                checked={filters.region.includes(r)}
                                onChange={() => handleMultiSelect('region', r)}
                            />
                            {r}
                        </label>
                    ))}
                </div>
            )}

            {filterOptions.genders && (
                <div className="filter-group">
                    <label>Gender</label>
                    {filterOptions.genders.map(g => (
                        <label key={g} className="checkbox">
                            <input
                                type="checkbox"
                                checked={filters.gender.includes(g)}
                                onChange={() => handleMultiSelect('gender', g)}
                            />
                            {g}
                        </label>
                    ))}
                </div>
            )}

            <div className="filter-group">
                <label>Age Range</label>
                <input
                    type="number"
                    placeholder="Min"
                    value={filters.ageMin}
                    onChange={(e) => handleInput('ageMin', e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Max"
                    value={filters.ageMax}
                    onChange={(e) => handleInput('ageMax', e.target.value)}
                />
            </div>

            {filterOptions.categories && (
                <div className="filter-group">
                    <label>Category</label>
                    {filterOptions.categories.map(c => (
                        <label key={c} className="checkbox">
                            <input
                                type="checkbox"
                                checked={filters.category.includes(c)}
                                onChange={() => handleMultiSelect('category', c)}
                            />
                            {c}
                        </label>
                    ))}
                </div>
            )}

            {filterOptions.paymentMethods && (
                <div className="filter-group">
                    <label>Payment</label>
                    {filterOptions.paymentMethods.map(p => (
                        <label key={p} className="checkbox">
                            <input
                                type="checkbox"
                                checked={filters.paymentMethod.includes(p)}
                                onChange={() => handleMultiSelect('paymentMethod', p)}
                            />
                            {p}
                        </label>
                    ))}
                </div>
            )}

            <div className="filter-group">
                <label>Date Range</label>
                <input
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) => handleInput('dateFrom', e.target.value)}
                />
                <input
                    type="date"
                    value={filters.dateTo}
                    onChange={(e) => handleInput('dateTo', e.target.value)}
                />
            </div>
        </div>
    );
}
