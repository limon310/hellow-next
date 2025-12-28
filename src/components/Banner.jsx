'use client'
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {
    const router = useRouter();
    const handleButton = () =>{
        const pass = prompt("enter your password")
        if(pass == "1234"){
            // console.log(router)
            router.push('/dashboard')
        }
    }
    return (
        <div className='bg-linear-60 from-cyan-200 to-cyan-300 text-black p-8 rounded-2xl text-center'>
            <h2 className='text-4xl font-bold'>Wellcome to Dev Story</h2>
            <button onClick={handleButton} className='py-3 px-7 bg-blue-500 hover:bg-blue-700 duration-200 mt-6 rounded-2xl cursor-pointer'>Share Story</button>
        </div>
    );
};

export default Banner;