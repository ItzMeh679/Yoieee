'use client';
import { useState } from 'react';
import { SignInButton, SignedOut, useUser } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import { Play, Users, Gamepad2, Crown, ArrowRight, Youtube } from 'lucide-react';
import Link from 'next/link';
import { Navigation } from '../components/ui/navigation';
import { Button } from '../components/ui/button';

export default function HomePage() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const { isLoaded } = useUser(); // Add this to prevent hydration mismatch

  const features = [
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Exclusive Minecraft Server",
      description: "Join our survival server with custom events and challenges"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Discord VIP Access",
      description: "Get exclusive roles and access to member-only channels"
    },
    {
      icon: <Crown className="w-8 h-8" />,
      title: "Stream Priority",
      description: "Get priority access and shoutouts in live streams"
    }
  ];

  // Add loading state to prevent hydration mismatch
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-black">
        <Navigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-8 h-8 border-4 border-red-500 border-solid rounded-full animate-spin border-t-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Custom Font Import */}
      <style jsx>{`
        @font-face {
          font-family: 'Minecraft';
          src:
               url('/fonts/minecraft.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
      `}</style>
      <Navigation />

      {/* Banner Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Banner Image with Light Gradient Overlay - Optimized for 4K */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.3)), url('/banner.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
            imageRendering: 'crisp-edges'
          }}
        />
        
        {/* Gradient Fade to Black - starts from 70% down for more visible banner */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent from-70% to-black" />
      </section>

      {/* Content Section - positioned after banner with proper spacing */}
      <section className="relative px-6 py-20 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-16"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mb-8 text-6xl font-bold text-red-400 md:text-8xl lg:text-9xl"
              style={{ fontFamily: 'Minecraft, monospace' }}
            >
              <span className="text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.4)]">YOIEEE</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mb-8 text-2xl font-bold text-white md:text-3xl"
            >
              Join the ultimate <span className="text-red-400">Minecraft community</span>
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mb-12 text-lg text-gray-200 md:text-xl"
            >
              Exclusive server access, Discord perks, and live stream priority!
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex flex-col justify-center gap-4 sm:flex-row"
            >
              <SignedOut>
                <SignInButton mode="modal">
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button 
                      size="lg" 
                      className="flex items-center gap-3 px-8 py-4 text-lg transition-all duration-300 bg-red-600 border-red-600 shadow-xl hover:bg-red-700 hover:border-red-700 hover:shadow-red-500/50"
                    >
                      <Play className="w-6 h-6" />
                      Get Started
                    </Button>
                  </motion.div>
                </SignInButton>
              </SignedOut>
              
              <motion.a
                whileHover={{ scale: 1.05 }}
                href="https://www.youtube.com/@Yoieee/join"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="flex items-center gap-3 px-8 py-4 text-lg text-white transition-all duration-300 border-red-500 shadow-xl bg-black/80 hover:bg-red-900/30 hover:border-red-400 hover:text-red-300 hover:shadow-red-500/40 backdrop-blur-sm"
                >
                  <Youtube className="w-6 h-6 text-red-500" />
                  Join on YouTube
                </Button>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-6 py-20 bg-black">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear" 
            }}
            className="absolute w-64 h-64 rounded-full top-1/4 right-1/4 bg-gradient-to-r from-red-900/20 to-red-700/20 blur-3xl"
          />
          <motion.div
            animate={{ 
              rotate: -360,
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "linear" 
            }}
            className="absolute rounded-full bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-red-800/20 to-red-600/20 blur-3xl"
          />
        </div>
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-4xl font-bold text-center text-white md:text-5xl"
          >
            Why Join <span className="text-red-400">YOIEEE</span>?
          </motion.h2>
          
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative group"
              >
                <div className="h-full p-8 transition-all duration-300 border bg-gray-900/80 backdrop-blur-sm border-red-900/30 rounded-2xl hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/20">
                  <div className={`text-red-400 mb-4 transition-all duration-300 ${hoveredCard === index ? 'scale-110 text-red-300' : ''}`}>
                    {feature.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-white">{feature.title}</h3>
                  <p className="leading-relaxed text-gray-300">{feature.description}</p>
                </div>
                
                {/* Hover effect */}
                <div className="absolute inset-0 transition-opacity duration-300 opacity-0 pointer-events-none bg-gradient-to-r from-red-500/10 to-red-400/10 rounded-2xl group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 transition-all duration-300 border bg-gray-900/80 backdrop-blur-sm border-red-900/30 rounded-3xl hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/20"
          >
            <h3 className="mb-6 text-3xl font-bold text-white md:text-4xl">
              Ready to Join the <span className="text-red-400">Adventure</span>?
            </h3>
            <p className="mb-8 text-lg text-gray-300">
              Get instant access to our Minecraft server, exclusive Discord channels, and priority in live streams!
            </p>
            
            <Link href="/memberships">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button 
                  size="lg" 
                  className="flex items-center gap-3 mx-auto transition-all duration-300 bg-red-600 border-red-600 shadow-lg hover:bg-red-700 hover:border-red-700 hover:shadow-red-500/40"
                >
                  View Memberships
                  <ArrowRight className="w-6 h-6" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}