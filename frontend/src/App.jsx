import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [data, setData] = useState([]);
  const [options, setOptions] = useState({});
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({});
  const [filters, setFilters] = useState({
    search: '',
    region: [],
    gender: [],
    ageMin: null,
    ageMax: null,
    category: [],
    paymentMethod: [],
    dateFrom: null,
    dateTo: null,
    sortBy: 'date',
    sortOrder: -1,
    page: 1
  });

  useEffect(() => {
    fetchOptions();
  }, []);

  useEffect(() => {
    loadData();
  }, [filters]);

  const fetchOptions = async () => {
    try {
      const response = await axios.get(API_BASE_URL + '/filter-options');
      if (response.data.success) {
        setOptions(response.data);
      }
    } catch (error) {
      console.error('Error fetching options:', error);
    }
  };
  const loadData = async () => {
    setLoading(true);
    try {
      // Build query parameters - convert arrays properly
      const params = new URLSearchParams();

      if (filters.search) params.append('search', filters.search);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
      if (filters.page) params.append('page', filters.page);

      // Add array filters
      if (filters.region && filters.region.length > 0) {
        filters.region.forEach(r => params.append('region', r));
      }
      if (filters.gender && filters.gender.length > 0) {
        filters.gender.forEach(g => params.append('gender', g));
      }
      if (filters.category && filters.category.length > 0) {
        filters.category.forEach(c => params.append('category', c));
      }
      if (filters.paymentMethod && filters.paymentMethod.length > 0) {
        filters.paymentMethod.forEach(p => params.append('paymentMethod', p));
      }
      if (filters.ageMin) params.append('ageMin', filters.ageMin);
      if (filters.ageMax) params.append('ageMax', filters.ageMax);
      if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
      if (filters.dateTo) params.append('dateTo', filters.dateTo);

      const response = await axios.get(API_BASE_URL + '/sales?' + params.toString());
      if (response.data.success) {
        setData(response.data.data);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };


  const handleSearch = (value) => {
    setFilters(prev => ({ ...prev, search: value, page: 1 }));
  };

  const toggleRegion = (region) => {
    setFilters(prev => ({
      ...prev,
      region: prev.region.includes(region)
        ? prev.region.filter(r => r !== region)
        : [...prev.region, region],
      page: 1
    }));
  };

  const toggleGender = (gender) => {
    setFilters(prev => ({
      ...prev,
      gender: prev.gender.includes(gender)
        ? prev.gender.filter(g => g !== gender)
        : [...prev.gender, gender],
      page: 1
    }));
  };

  const toggleCategory = (category) => {
    setFilters(prev => ({
      ...prev,
      category: prev.category.includes(category)
        ? prev.category.filter(c => c !== category)
        : [...prev.category, category],
      page: 1
    }));
  };

  const togglePayment = (payment) => {
    setFilters(prev => ({
      ...prev,
      paymentMethod: prev.paymentMethod.includes(payment)
        ? prev.paymentMethod.filter(p => p !== payment)
        : [...prev.paymentMethod, payment],
      page: 1
    }));
  };

  const handleAgeMin = (value) => {
    setFilters(prev => ({
      ...prev,
      ageMin: value ? parseInt(value) : null,
      page: 1
    }));
  };

  const handleAgeMax = (value) => {
    setFilters(prev => ({
      ...prev,
      ageMax: value ? parseInt(value) : null,
      page: 1
    }));
  };

  const handleDateFrom = (value) => {
    setFilters(prev => ({
      ...prev,
      dateFrom: value,
      page: 1
    }));
  };

  const handleDateTo = (value) => {
    setFilters(prev => ({
      ...prev,
      dateTo: value,
      page: 1
    }));
  };

  const handleSort = (value) => {
    const [sortBy, sortOrder] = value.split(':');
    setFilters(prev => ({
      ...prev,
      sortBy,
      sortOrder: parseInt(sortOrder),
      page: 1
    }));
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  const clearAllFilters = () => {
    setFilters({
      search: '',
      region: [],
      gender: [],
      ageMin: null,
      ageMax: null,
      category: [],
      paymentMethod: [],
      dateFrom: null,
      dateTo: null,
      sortBy: 'date',
      sortOrder: -1,
      page: 1
    });
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🏠 TruEstate Sales Management</h1>
        <p>Advanced Sales Data Analysis System</p>
      </header>

      <main className="container">
        <div className="layout">
          {/* SIDEBAR - FILTERS */}
          <aside className="sidebar">
            <div className="filter-panel">
              <div className="filter-header">
                <h3>Filters</h3>
                <button className="clear-btn" onClick={clearAllFilters}>
                  Clear All
                </button>
              </div>

              {options.regions && options.regions.length > 0 && (
                <div className="filter-group">
                  <label className="filter-label">Region</label>
                  <div className="checkbox-group">
                    {options.regions.map(region => (
                      <label key={region} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={filters.region.includes(region)}
                          onChange={() => toggleRegion(region)}
                        />
                        <span>{region}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {options.genders && options.genders.length > 0 && (
                <div className="filter-group">
                  <label className="filter-label">Gender</label>
                  <div className="checkbox-group">
                    {options.genders.map(gender => (
                      <label key={gender} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={filters.gender.includes(gender)}
                          onChange={() => toggleGender(gender)}
                        />
                        <span>{gender}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="filter-group">
                <label className="filter-label">Age Range</label>
                <div className="range-group">
                  <input
                    type="number"
                    placeholder="Min Age"
                    value={filters.ageMin || ''}
                    onChange={(e) => handleAgeMin(e.target.value)}
                    className="range-input"
                  />
                  <span className="range-dash">-</span>
                  <input
                    type="number"
                    placeholder="Max Age"
                    value={filters.ageMax || ''}
                    onChange={(e) => handleAgeMax(e.target.value)}
                    className="range-input"
                  />
                </div>
              </div>

              {options.categories && options.categories.length > 0 && (
                <div className="filter-group">
                  <label className="filter-label">Category</label>
                  <div className="checkbox-group">
                    {options.categories.map(category => (
                      <label key={category} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={filters.category.includes(category)}
                          onChange={() => toggleCategory(category)}
                        />
                        <span>{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {options.paymentMethods && options.paymentMethods.length > 0 && (
                <div className="filter-group">
                  <label className="filter-label">Payment Method</label>
                  <div className="checkbox-group">
                    {options.paymentMethods.map(method => (
                      <label key={method} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={filters.paymentMethod.includes(method)}
                          onChange={() => togglePayment(method)}
                        />
                        <span>{method}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="filter-group">
                <label className="filter-label">Date Range</label>
                <input
                  type="date"
                  value={filters.dateFrom || ''}
                  onChange={(e) => handleDateFrom(e.target.value)}
                  className="date-input"
                />
                <input
                  type="date"
                  value={filters.dateTo || ''}
                  onChange={(e) => handleDateTo(e.target.value)}
                  className="date-input"
                />
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <section className="content">
            {/* SEARCH BAR */}
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Search by Customer Name or Phone Number..."
                value={filters.search}
                onChange={(e) => handleSearch(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>

            {/* SORT DROPDOWN */}
            <div className="sort-container">
              <label htmlFor="sort-select">Sort By:</label>
              <select
                id="sort-select"
                className="sort-select"
                onChange={(e) => handleSort(e.target.value)}
                defaultValue="date:-1"
              >
                <option value="date:-1">Date (Newest First)</option>
                <option value="date:1">Date (Oldest First)</option>
                <option value="quantity:-1">Quantity (High to Low)</option>
                <option value="quantity:1">Quantity (Low to High)</option>
                <option value="customerName:1">Customer Name (A-Z)</option>
                <option value="customerName:-1">Customer Name (Z-A)</option>
              </select>
            </div>

            {/* DATA TABLE */}
            <div className="table-wrapper">
              {loading && <div className="loading-message">Loading data...</div>}
              {!loading && data.length === 0 && (
                <div className="no-results-message">
                  No results found. Try adjusting your filters.
                </div>
              )}
              {!loading && data.length > 0 && (
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Customer Name</th>
                        <th>Phone</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Qty</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Payment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map(row => (
                        <tr key={row._id}>
                          <td>{row.customerName}</td>
                          <td>{row.phoneNumber}</td>
                          <td>{row.productName}</td>
                          <td>{row.productCategory}</td>
                          <td>{row.quantity}</td>
                          <td className="amount">₹{row.finalAmount ? row.finalAmount.toFixed(0) : 0}</td>
                          <td>{new Date(row.date).toLocaleDateString()}</td>
                          <td>{row.paymentMethod}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* PAGINATION */}
            {pagination.totalPages > 0 && (
              <div className="pagination">
                <button
                  className="pagination-btn"
                  disabled={!pagination.hasPrevPage}
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                >
                  ← Previous
                </button>
                <span className="page-info">
                  Page {pagination.currentPage} of {pagination.totalPages}
                  ({pagination.totalRecords} total records)
                </span>
                <button
                  className="pagination-btn"
                  disabled={!pagination.hasNextPage}
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2025 TruEstate Sales Management. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
