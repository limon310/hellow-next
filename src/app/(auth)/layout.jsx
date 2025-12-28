import React from 'react';

const AuthLayout = ({children}) => {
    return (
        <div className='flex gap-3'>
            <div className='flex-2'>{children}</div>
            <div className='flex-1 bg-gray-500 p-5 justify-center items-center min-h-screen'>
                <h2 className='text-3xl font-bold'>WelCome</h2>
            </div>
        </div>
    );
};

export default AuthLayout;