import React from 'react'
import styles from "./Pagination.module.css";

export default function Pagination({ totalPages, currentPage, onChange }) {
    return (
        <div className={styles.pagination}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                    key={page}
                    className={page === currentPage ? styles.active : ""}
                    onClick={() => onChange(page)}
                >
                    {page}
                </button>
            ))}
        </div>
    );
}
