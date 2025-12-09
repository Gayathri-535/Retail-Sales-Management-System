import React from 'react';
import '../styles/Pagination.css';

export default function Pagination({ pagination = {}, onPageChange }) {
    if (!pagination.totalPages) return null;

    return (
        <div className="pagination">
            <button disabled={!pagination.hasPrevPage} onClick={() => onPageChange(pagination.currentPage - 1)}>
                ← Previous
            </button>
            <span>Page {pagination.currentPage} of {pagination.totalPages}</span>
            <button disabled={!pagination.hasNextPage} onClick={() => onPageChange(pagination.currentPage + 1)}>
                Next →
            </button>
        </div>
    );
}
