import React from 'react'
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="w-full  bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700
         text-gray-50 dark:text-gray-50 py-8">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                <p className="text-sm text-center sm:text-left">© 2026 <strong >Vikash Thakur</strong>. All rights reserved.</p>
                <div className='flex flex-wrap justify-center sm:justify-end gap-4'>
                    <Link className='text-gray-50 hover:text-blue-800 transition-colors duration-200 ' href='/terms' data-discover='true'>Terms of Service</Link>
                    <Link className='text-gray-50 hover:text-blue-800 transition-colors duration-200 ' href='/privacy' data-discover='true'>Privacy Policy</Link>
                </div>
            </div>

        </footer>
    )
}

export default Footer 
