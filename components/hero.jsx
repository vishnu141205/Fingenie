"use client";

import React from 'react';
import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";

const HeroSection = () => {
  return (
    <div className='pb-20 px-4'>
        <div className='container mx-auto text-center'>
            <h1 className='text-5xl md:text-8xl lg:text-[105px] pb-6 bg-gradient-to-r from-blue-500 to-blue-300 
           text-transparent bg-clip-text font-extrabold'>
                Smarter Finance Tracking for a Stress-Free Future</h1>
            <p className='text-xl text-gray-500 mb-8 max-w-2xl mx-auto'>The simple, smart, and secure way to track your spending, manage budgets, and understand your financial health. Powered by AI</p>
            <div>
                <Link href={"/dashboard"}>
                    <Button size="lg" className="px-8 mb-6">
                        Get Started
                    </Button>
                </Link>
            </div>
            <div >
                <div>
                    <Image
                    src={"/frontpage.jpg"}
                    width={1200}
                    height={500}
                    alt="Dashboard Preview"
                    className="rounded-lg shadow-2xl border mx-auto"
                    priority
                    />
                </div>
            </div>
        </div>
    </div>
  );
}

export default HeroSection;