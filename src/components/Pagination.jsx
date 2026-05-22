import React, { useState } from 'react'

export default function Pagination({ totalPages, onPageChange, currentPage }) {

    const getPageNumbers = () => {
        const page = [];

        if (currentPage <= 3) {
            for (let i = 0; i < 5; i++) {
                page.push(i + 1)
            }

            if (totalPages > 5) {
                page.push("...");
                page.push(totalPages)
            }
        }

        else if (currentPage < totalPages - 2) {
            page.push(1);
            page.push("...");
            for (let i = currentPage - 1; i <= currentPage + 1; i++) {
                page.push(i)
            }
            page.push("...");
            page.push(totalPages)
        }

        else {
            page.push(1);
            page.push("...");

            for (let i = totalPages - 4; i <= totalPages; i++) {
                page.push(i)
            }
        }

        return page;
    }


    return (
        <div className='pagination'>
            <button disabled={currentPage === 1} className='page-number nav-button' onClick={() => onPageChange(currentPage - 1)}>{`<`}</button>
            {
                getPageNumbers()?.map((page, i) => (
                    <div key={i}>
                        <button
                            className={`page-number ${page === currentPage ? 'active' : ''} ${page === '...' ? 'ellipsis' : ''}`}
                            disabled={page === '...'}
                            onClick={() => page !== '...' && onPageChange(page)}
                        >
                            {page}
                        </button>
                    </div>
                ))
            }
            <button disabled={currentPage === totalPages} className='page-number nav-button' onClick={() => onPageChange(currentPage + 1)}>
                {`>`}
            </button>
        </div>
    )
}
