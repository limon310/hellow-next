import Link from 'next/link';
import React from 'react';

const NotFound404 = () => {
    return (
        <div className='min-h-screen flex flex-col justify-center items-center'>
            <h2 className='text-3xl'>Page Not found</h2>
            <Link href={"/"} className='py-3 px-5 rounded-2xl bg-gray-500 hover:bg-gray-700 mt-5'>Back Home</Link>
        </div>
    );
};

export default NotFound404;