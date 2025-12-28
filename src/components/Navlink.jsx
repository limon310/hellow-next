import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Navlink = ({href, children}) => {
    const pathname = usePathname();
    return (
        <Link className={`${pathname.startsWith(href) && "bg-sky-700 py-3 px-5 rounded-2xl"}`} href={href}>{children}</Link>
    );
};

export default Navlink;