'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import Navlink from './Navlink';

const Header = () => {
    const pathname = usePathname();
    // console.log(pathname);
    if(pathname.startsWith("/dashboard")){
        return <></>
    }
    return (
        <header className="py-3 px-4 bg-linear-60 bg-orange-300 to-orange-400 flex justify-between">
            <Link href={"/"} className='text-3xl font-semibold text-black'>Dev Story</Link>
            <nav className='text-2xl space-x-3 text-gray-800'>
               <Navlink href="/about">about</Navlink> 
               <Navlink href="/login">login</Navlink> 
               <Navlink href="/register">register</Navlink> 
               <Navlink href="/tutorials">tutorials</Navlink>
               <Navlink href="/stories">Story</Navlink> 
            </nav>
        </header>
    );
};

export default Header;