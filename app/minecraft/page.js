'use client';
import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import { YouTubeVerification } from '../../components/membership/yoieee-verification';

// Simple components to replace external dependencies
const Navigation = () => (
  <nav className="sticky top-0 z-50 border-b bg-black/80 backdrop-blur-sm border-red-900/20">
    <div className="max-w-4xl px-6 py-4 mx-auto">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-2xl font-black text-red-500">
          YOIEEE
        </Link>
        <div className="items-center hidden gap-8 md:flex">
          <Link href="/" className="text-white transition-colors hover:text-red-400">
            Home
          </Link>
          <Link href="/memberships" className="text-white transition-colors hover:text-red-400">
            Memberships
          </Link>
        </div>
      </div>
    </div>
  </nav>
);

const LoadingScreen = ({ message }) => (
  <div className="flex items-center justify-center min-h-screen bg-black">
    <div className="text-center">
      <Loader2 className="w-12 h-12 mx-auto mb-4 text-red-500 animate-spin" />
      <p className="text-lg text-white">{message}</p>
    </div>
  </div>
);

const ServerInfo = () => (
  <div className="p-8 mb-8 border bg-gray-900/80 backdrop-blur-sm border-red-900/30 rounded-2xl">
    <h2 className="mb-6 text-2xl font-bold text-red-400">Server Information</h2>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div>
          <h3 className="mb-2 text-lg font-semibold text-white">Server Details</h3>
          <div className="space-y-2">
            <p className="text-gray-300">
              <span className="text-red-400">IP Address:</span> 148.113.1.53:25783
            </p>
            <p className="text-gray-300">
              <span className="text-red-400">Version:</span> 1.20.1 (Java Edition)
            </p>
            <p className="text-gray-300">
              <span className="text-red-400">Type:</span> Survival SMP
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <h3 className="mb-2 text-lg font-semibold text-white">Server Status</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span className="text-green-400">Online</span>
            </div>
            <p className="text-gray-300">Players: 7/20</p>
            <p className="text-gray-300">Uptime: 99.9%</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ConnectionSteps = () => (
  <div className="p-8 mb-8 border bg-gray-900/80 backdrop-blur-sm border-red-900/30 rounded-2xl">
    <h2 className="mb-6 text-2xl font-bold text-red-400">How to Connect</h2>
    <div className="space-y-4">
      {[
        "Open Minecraft Java Edition",
        "Click 'Multiplayer'",
        "Click 'Add Server'",
        "Enter Server Name: 'YOIEEE SMP'",
        "Enter Server Address: 148.113.1.53:25783",
        "Click 'Done' then 'Join Server'"
      ].map((step, index) => (
        <div key={index} className="flex items-start space-x-4">
          <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 text-sm font-bold text-white bg-red-600 rounded-full">
            {index + 1}
          </div>
          <p className="pt-1 text-gray-300">{step}</p>
        </div>
      ))}
    </div>
  </div>
);

const ServerRules = () => (
  <div className="p-8 mb-8 border bg-gray-900/80 backdrop-blur-sm border-red-900/30 rounded-2xl">
    <h2 className="mb-6 text-2xl font-bold text-red-400">Server Rules</h2>
    <div className="space-y-3">
      {[
        "No griefing or destroying other players' builds",
        "Be respectful in chat and voice channels",
        "No cheating, hacking, or exploiting",
        "Follow all Discord and community guidelines",
        "Keep builds appropriate and family-friendly",
        "Ask before taking items from others",
        "Have fun and be creative!"
      ].map((rule, index) => (
        <div key={index} className="flex items-start space-x-3">
          <span className="mt-1 text-red-400">•</span>
          <p className="text-gray-300">{rule}</p>
        </div>
      ))}
    </div>
  </div>
);

export default function MinecraftPage() {
  const { user, isLoaded } = useUser();
  const [membership, setMembership] = useState(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isLoaded && user) {
      checkMembership();
    } else if (isLoaded) {
      setLoading(false);
    }
  }, [isLoaded, user]);

  useEffect(() => {
    // Check URL parameters for verification results
    const urlParams = new URLSearchParams(window.location.search);
    const verified = urlParams.get('verified');
    const error = urlParams.get('error');
    
    if (verified === 'true') {
      toast.success('YouTube membership verified successfully!');
      setTimeout(() => {
        checkMembership(); // Refresh membership status
      }, 1000);
    } else if (error) {
      const errorMessages = {
        'no_membership': 'No active YouTube membership found',
        'auth_failed': 'YouTube authentication failed',
        'user_not_found': 'User account not found'
      };
      toast.error(errorMessages[error] || 'Verification failed');
    }
  }, []);

  const checkMembership = async () => {
    try {
      const response = await fetch('/api/memberships');
      const data = await response.json();
      
      setMembership(data.membership);
      setHasAccess(data.hasAccess || false);
      setMessage(data.message || '');
      
    } catch (error) {
      console.error('Failed to check membership:', error);
      toast.error('Failed to verify membership');
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded || loading) {
    return <LoadingScreen message="Verifying your membership..." />;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black">
        <Navigation />
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-6">
          <div className="max-w-md text-center">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
            <h2 className="mb-4 text-2xl font-bold text-white">Sign In Required</h2>
            <p className="mb-6 text-gray-300">Please sign in to access the Minecraft server information.</p>
            <Link href="/sign-in">
              <button className="px-6 py-3 text-white transition-colors bg-red-600 rounded-lg hover:bg-red-700">
                Sign In
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      <div className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-black md:text-5xl">
              <span className="text-transparent bg-gradient-to-r from-red-500 to-red-300 bg-clip-text">
                YOIEEE Minecraft SMP
              </span>
            </h1>
            <p className="text-lg text-gray-300">
              Exclusive server access for <span className="font-semibold text-red-400">YOIEEE</span> YouTube members
            </p>
          </div>

          {/* Membership Status */}
          <div className="p-6 mb-8 border bg-gray-900/80 backdrop-blur-sm border-red-900/30 rounded-2xl">
            <div className="flex items-center gap-4">
              {hasAccess ? (
                <>
                  <CheckCircle className="flex-shrink-0 w-8 h-8 text-green-400" />
                  <div>
                    <h3 className="text-xl font-bold text-green-400">Access Granted!</h3>
                    <p className="text-gray-300">
                      Welcome, {membership?.tier?.replace('YOIEEE_', '').replace('_', ' ')} member! 
                      You can access our Minecraft server.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle className="flex-shrink-0 w-8 h-8 text-yellow-400" />
                  <div>
                    <h3 className="text-xl font-bold text-yellow-400">Verification Required</h3>
                    <p className="text-gray-300">{message}</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {hasAccess ? (
            <>
              <ServerInfo />
              <ConnectionSteps />
              <ServerRules />
            </>
          ) : (
            <YouTubeVerification onVerificationComplete={checkMembership} />
          )}

          {/* Back to Home */}
          <div className="mt-12 text-center">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-red-400 transition-colors hover:text-red-300"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}