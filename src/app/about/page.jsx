import Title from '@/components/Title';
import Link from 'next/link';
import React from 'react';

const About = () => {
    return (
        <div>
            <Title>About page</Title>
            <nav className='space-x-3'>
                <Link href={"/about/contuct"}>contuct</Link>
                <Link href={"/about/team"}>team</Link>
            </nav>
        </div>
    );
};

export default About;