import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <nav className='h-16 from-gray-900 bg-linear-to-r to-slate-300 text-white flex justify-between px-10 items-center'>
        <Link href={'/'}><div className='text-2xl font-bold font-sans'>BitLinks</div></Link>
        <ul className='flex gap-5 text-black justify-between items-center'>
            <Link href={'/'}><li className='list-none hover:font-bold'>Home</li></Link>
            <Link href={'/about'}><li className='list-none hover:font-bold'>About</li></Link>
            <Link href={'/shorten'}><li className='list-none hover:font-bold'>Shorten</li></Link>
            <Link href={'/contact'}><li className='list-none hover:font-bold'>Contact</li></Link>
            <li className='flex gap-4'>
                <Link href={'/shorten'}><button type="button" className="text-white shadow-lg shadow-black p-3 bg-linear-to-r rounded-xl hover:font-bold from-purple-500 to-pink-500 hover:bg-linear-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Try Now</button></Link>
                <Link href={'/github'}><button type="button" className="text-white shadow-lg shadow-black p-3 bg-linear-to-r rounded-xl hover:font-bold from-purple-500 to-pink-500 hover:bg-linear-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Github</button></Link>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar
