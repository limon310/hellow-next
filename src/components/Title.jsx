import React from 'react';

const Title = ({children}) => {
    return (
        <div className=''>
            <h2 className='bg-linear-60 from-cyan-100 to-cyan-200 text-black text-3xl font-semibold p-5 rounded-2xl'>{children}</h2>
        </div>
    );
};

export default Title;