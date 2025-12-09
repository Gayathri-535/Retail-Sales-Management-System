import React from 'react';
import '../styles/DataTable.css';

export default function DataTable({ data = [], loading }) {
    if (loading) return <div className="loading">Loading...</div>;
    if (!data.length) return <div className="no-results">No results found</div>;

    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Customer Name</th>
                        <th>Phone</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Payment</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row) => (
                        <tr key={row._id}>
                            <td>{row.customerName}</td>
                            <td>{row.phoneNumber}</td>
                            <td>{row.productName}</td>
                            <td>{row.productCategory}</td>
                            <td>{row.quantity}</td>
                            <td>₹{row.finalAmount?.toFixed(0)}</td>
                            <td>{new Date(row.date).toLocaleDateString()}</td>
                            <td>{row.paymentMethod}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
