import { Button } from '@/components/ui/button';
import Link  from 'next/link';
import React from 'react';

const Notfound = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
        <h1 className='text-3xl font-bold text-blue-500'>404 - Page Not Found</h1>
        <p className='mt-4 mb-4 text-gray-600'>The page you are looking for does not exist.</p>
        <Link href='/'>
            <Button>Go to Home</Button>
        </Link>  
    </div>
  );
};

export default Notfound;