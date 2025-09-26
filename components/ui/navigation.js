'use client';
import { motion } from 'framer-motion';
import { SignInButton, SignedIn, SignedOut, UserButton, useUser } from '@clerk/nextjs';
import { Button } from './button';
import Link from 'next/link';

export const Navigation = () => {
  const { isLoaded } = useUser(); // Prevent hydration mismatch

  return (
    <nav className="relative z-50 px-6 py-4 border-b bg-black/20 backdrop-blur-md border-red-900/20">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold text-white transition-colors duration-300 hover:text-red-300"
        >
          <Link href="/">YOIEEE</Link>
        </motion.div>
        
        <div className="flex items-center space-x-6">
          <Link 
            href="/memberships" 
            className="px-2 py-1 text-white transition-colors rounded hover:text-red-400 hover:shadow-lg hover:shadow-red-500/20"
          >
            Memberships
          </Link>
          
          {/* Only show auth-dependent content after Clerk loads */}
          {isLoaded && (
            <>
              <SignedIn>
                <Link 
                  href="/minecraft" 
                  className="px-2 py-1 text-white transition-colors rounded hover:text-red-400 hover:shadow-lg hover:shadow-red-500/20"
                >
                  Minecraft
                </Link>
                <div className="ml-2">
                  <UserButton 
                    afterSignOutUrl="/"
                    appearance={{
                      elements: {
                        avatarBox: "hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300",
                        userButtonPopoverCard: {
                          backgroundColor: '#1f1f1f',
                          border: '1px solid rgba(220, 38, 38, 0.3)',
                        },
                        userButtonPopoverActionButton: {
                          '&:hover': {
                            backgroundColor: '#dc2626',
                          },
                        },
                      }
                    }}
                  />
                </div>
              </SignedIn>
              <SignedOut>
                <SignInButton mode="modal">
                  <Button className="transition-all duration-300 bg-red-600 border-red-600 shadow-lg hover:bg-red-700 hover:border-red-700 hover:shadow-red-500/40">
                    Sign In
                  </Button>
                </SignInButton>
              </SignedOut>
            </>
          )}
          
          {/* Show loading placeholder when auth is loading */}
          {!isLoaded && (
            <div className="flex items-center space-x-4">
              <div className="w-16 h-8 bg-gray-800 rounded animate-pulse"></div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};