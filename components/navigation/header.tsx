"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo / App Title */}
          <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-yellow-400">
            MyApp
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-6">
            <Link href="/assignments" className="hover:text-blue-500 dark:hover:text-yellow-400">
              Assignments
            </Link>
            <Link href="/productList" className="hover:text-blue-500 dark:hover:text-yellow-400">
              Product List
            </Link>
            <Link href="/user/list" className="hover:text-blue-500 dark:hover:text-yellow-400">
              User List
            </Link>
            <Link href="/user/clientSideList" className="hover:text-blue-500 dark:hover:text-yellow-400">
              User List (CSR)
            </Link><Link href="/signup" className="hover:text-blue-500 dark:hover:text-yellow-400">
              Sign Up
            </Link>
          </nav>

          {/* <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm dark:bg-yellow-400 dark:text-black">
            Login
          </button> */}
        </div>
      </div>
    </header>
  );
}
