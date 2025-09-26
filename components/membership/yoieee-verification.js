'use client';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Youtube, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export const YouTubeVerification = ({ onVerificationComplete }) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(null);

  const handleVerifyMembership = async () => {
    try {
      setIsVerifying(true);
      setVerificationStatus(null);
      
      const response = await fetch('/api/memberships', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'verify_youtube' }),
      });
      
      const data = await response.json();
      
      if (data.success && data.authUrl) {
        // Redirect to YouTube OAuth
        window.location.href = data.authUrl;
      } else {
        throw new Error(data.error || 'Verification failed');
      }
      
    } catch (error) {
      console.error('Verification error:', error);
      toast.error('Failed to start verification process');
      setVerificationStatus('error');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="p-8 border bg-gray-900/80 backdrop-blur-sm border-red-900/30 rounded-2xl">
      <div className="text-center">
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-red-600 rounded-full">
          <Youtube className="w-8 h-8 text-white" />
        </div>
        
        <h3 className="mb-4 text-2xl font-bold text-white">
          Verify Your YouTube Membership
        </h3>
        
        <p className="mb-6 text-gray-300">
          Connect your YouTube account to verify your YOIEEE channel membership 
          and get access to our exclusive Minecraft server.
        </p>
        
        <div className="mb-8 space-y-4">
          <div className="flex items-center justify-center space-x-3 text-sm text-gray-400">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span>Secure OAuth verification</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-sm text-gray-400">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span>No payment processing - verification only</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-sm text-gray-400">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span>Instant access upon verification</span>
          </div>
        </div>
        
        {verificationStatus === 'error' && (
          <div className="p-4 mb-6 border rounded-lg bg-red-900/50 border-red-500/50">
            <div className="flex items-center justify-center space-x-2 text-red-400">
              <AlertCircle className="w-5 h-5" />
              <span>Verification failed. Please try again.</span>
            </div>
          </div>
        )}
        
        <button
          onClick={handleVerifyMembership}
          disabled={isVerifying}
          className="inline-flex items-center gap-3 px-8 py-4 text-white transition-all duration-300 bg-red-600 rounded-lg shadow-lg hover:bg-red-700 hover:shadow-red-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isVerifying ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Connecting...
            </>
          ) : (
            <>
              <Youtube className="w-5 h-5" />
              Verify YouTube Membership
            </>
          )}
        </button>
        
        <div className="p-4 mt-6 rounded-lg bg-gray-800/50">
          <h4 className="mb-2 font-semibold text-white">Required Membership Tiers:</h4>
          <div className="space-y-1 text-sm text-gray-300">
            <div>• <span className="text-purple-400">YOIEEE Insider (₹199/month)</span> - Basic Minecraft access</div>
            <div>• <span className="text-red-400">YOIEEE Elite (₹599/month)</span> - Premium features</div>
            <div>• <span className="text-yellow-400">YOIEEE Supreme (₹1999/month)</span> - VIP access</div>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Don't have a membership yet? 
            <a 
              href="https://www.youtube.com/@Yoieee/join" 
              target="_blank" 
              rel="noopener noreferrer"
              className="ml-1 text-red-400 underline hover:text-red-300"
            >
              Join on YouTube
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};