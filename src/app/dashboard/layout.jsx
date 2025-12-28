import Link from 'next/link';
import React from 'react';

const layout = ({ children }) => {
    return (
        <div className='grid grid-cols-12 gap-5 min-h-screen px-4 py-5'>
            <div className='col-span-3 border-r-2'>
                <Link href={"/"} className='text-3xl font-semibold text-black bg-amber-300 p-3 rounded-2xl'>Dev Story</Link>
                <div className='flex flex-col gap-5 mt-5'>
                    <Link href={"/dashboard/add-story"} className='py-3 px-5 w-full bg-gray-400 hover:bg-gray-600 text-lg rounded-2xl'>Add story</Link>
                    <Link href={"/dashboard/my-profile"} className='py-3 px-5 w-full bg-gray-400 hover:bg-gray-600 text-lg rounded-2xl'>my profile</Link>
                    <Link href={"/dashboard/settings"} className='py-3 px-5 w-full bg-gray-400 hover:bg-gray-600 text-lg rounded-2xl'>settings</Link>
                </div>
            </div>
            <div className='col-span-9'>{children}</div>
        </div>
    );
};

export default layout;