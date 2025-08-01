'use client'

import { UserButton, SignedIn, SignedOut, SignInButton } from '@clerk/nextjs'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-transparent shadow-md">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        <Link
          href="/"
          className="text-2xl font-extrabold text-gray-800 dark:text-white tracking-tight hover:scale-105 transition-transform duration-300"
        >
          Tier Events
        </Link>
        <div className="text-gray-800 dark:text-gray-100 flex items-center space-x-4">
          <SignedIn>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal" />
          </SignedOut>
        </div>
      </div>
    </nav>
  )
}
