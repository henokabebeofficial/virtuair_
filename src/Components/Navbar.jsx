import React from 'react'
import {Menu,X} from "lucide-react";
import { useState } from 'react';
import logo from "../assets/logo.png"

function Navbar() {
    const [open,setOpen] = useState(false)

    const toggleMenu = () =>{
        setOpen(!open)
    }
  return (
    <nav className='sticky top-0 py-3 z-50 backdrop-blur-lg border-b border-natural-700/80'>
        <div className="container px-4 mx-auto relative text-sm">
            <div className="flex align-center justify-between">
                <div className='flex items-center flex-shrink-0'>
                    <img className='w-10 h-10 mr-2' src={logo} alt="logo" />
                    <span className="text-xl tracking-tight">virtualR</span>
                </div>
                <ul className="hidden lg:flex ml-14 space-x-12 pt-3">
                    <li><a href="">Features</a></li>
                    <li><a href="">WorkFlow</a></li>
                    <li><a href="">Pricing</a></li>
                    <li><a href="">Testimonials</a></li>
                </ul>
                <div className="hidden lg:flex justify-center space-x-12 items-center">
                    <a href="" className='py-2 px-3 border rounded-md'>Sign In</a>
                    <a href="" className='py-2 px-3 border rounded-md bg-gradient-to-r from-orange-500 to-orange-800'>Create an account</a>
                </div>
                <div className="lg:hidden md:flex flex-col justify-end">
                    <button onClick={toggleMenu}> 
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
            {open && (
                <div className="fixed right-0 z-0  bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
                <ul>
                    <li className='py-4'><a href="">Features</a></li>
                    <li className='py-4'><a href="">WorkFlow</a></li>
                    <li className='py-4'><a href="">Pricing</a></li>
                    <li className='py-4'><a href="">Testimonials</a></li>
                </ul>
                 <div className="flex space-x-6">
                    <a href="" className='py-2 px-3 border rounded-md'>Sign In</a>
                    <a href="" className='py-2 px-3 border rounded-md bg-gradient-to-r from-orange-500 to-orange-800'>Create an account</a>
                </div>
                </div>
            )}
        </div>
    </nav>
  )
} 

export default Navbar