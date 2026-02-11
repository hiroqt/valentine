'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function Home() {
  const [screen, setScreen] = useState<'intro' | 'question' | 'celebration'>('intro');
  const [noClickCount, setNoClickCount] = useState(0);
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);

  // Hide loader after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const noMessages = [
    "Are you sure? 🥺",
    "Pleaseee? 🐰�",
    "Think about it... 💭",
    "Really? 😢",
    "Last chance 😭",
    "The bunny is sad now... 🐰💔"
  ];

  const handleNoClick = () => {
    setNoClickCount(prev => prev + 1);
    setYesButtonScale(prev => prev + 0.3);
    
    // Generate random position across the entire viewport
    const randomX = Math.random() * 80 - 40; // -40vw to 40vw
    const randomY = Math.random() * 60 - 30; // -30vh to 30vh
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setScreen('celebration');
  };

  const BunnyBackground = () => {
    const positions = [
      { left: 10, top: 15, emoji: '🐰', duration: 25 },
      { left: 85, top: 20, emoji: '🐇', duration: 30 },
      { left: 25, top: 70, emoji: '💕', duration: 28 },
      { left: 70, top: 80, emoji: '✨', duration: 22 },
      { left: 50, top: 10, emoji: '🐰', duration: 35 },
      { left: 15, top: 50, emoji: '💕', duration: 26 },
      { left: 90, top: 60, emoji: '🐇', duration: 32 },
      { left: 40, top: 85, emoji: '✨', duration: 24 },
      { left: 60, top: 40, emoji: '🐰', duration: 29 },
      { left: 5, top: 85, emoji: '💕', duration: 27 },
      { left: 80, top: 45, emoji: '🐇', duration: 31 },
      { left: 35, top: 25, emoji: '✨', duration: 23 },
      { left: 95, top: 90, emoji: '🐰', duration: 33 },
      { left: 20, top: 35, emoji: '💕', duration: 28 },
      { left: 75, top: 5, emoji: '✨', duration: 26 }
    ];

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {positions.map((pos, i) => (
          <motion.div
            key={i}
            initial={{ rotate: i * 24 }}
            animate={{ 
              y: [0, -30, 0],
              x: [0, i % 2 === 0 ? 20 : -20, 0],
              rotate: [i * 24, i * 24 + 180, i * 24 + 360]
            }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute text-4xl md:text-6xl"
            style={{ left: `${pos.left}%`, top: `${pos.top}%` }}
          >
            {pos.emoji}
          </motion.div>
        ))}
      </div>
    );
  };

  // Loading screen
  if (isLoading) {
    return (
      <div className="h-screen w-screen bg-gradient-to-br from-purple-200 via-purple-300 to-pink-200 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                scale: 0
              }}
              animate={{ 
                scale: [0, 1, 0],
                rotate: [0, 360]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeInOut"
              }}
              className="absolute w-16 h-16 relative"
            >
              <Image
                src="/sticker-aushsh.gif"
                alt="Bunny"
                fill
                className="object-contain"
                unoptimized
              />
            </motion.div>
          ))}
        </div>
        
        <div className="text-center z-10">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-[12rem] h-[12rem] mx-auto mb-8"
          >
            <Image
              src="/sticker-aushsh.gif"
              alt="Loading Bunny"
              fill
              className="object-contain"
              unoptimized
            />
          </motion.div>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex gap-2 justify-center mb-4">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                className="w-4 h-4 bg-pink-500 rounded-full"
              />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                className="w-4 h-4 bg-pink-500 rounded-full"
              />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                className="w-4 h-4 bg-pink-500 rounded-full"
              />
            </div>
            <p className="text-3xl font-bold text-pink-600">Loading...</p>
          </motion.div>
        </div>
      </div>
    );
  }

  if (screen === 'intro') {
    return (
      <div className="h-screen w-screen bg-gradient-to-br from-purple-200 via-purple-300 to-pink-200 flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        <BunnyBackground />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center w-full flex-1 flex flex-col items-center justify-center relative z-10 px-4"
        >
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="mb-4 sm:mb-6 md:mb-8 relative w-[8rem] h-[8rem] sm:w-[10rem] sm:h-[10rem] md:w-[14rem] md:h-[14rem] lg:w-[16rem] lg:h-[16rem]"
          >
            <Image
              src="/machiko-rabbit.gif"
              alt="Machiko Rabbit"
              fill
              className="object-contain"
              unoptimized
            />
          </motion.div>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-bold text-pink-600 mb-4 sm:mb-6 md:mb-8 drop-shadow-lg px-2">
            Hi Teeee! 💕
          </h1>
          <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-gray-800 mb-8 sm:mb-12 md:mb-16 font-medium drop-shadow-sm px-2">
            Pwede mag tanong???
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setScreen('question')}
            className="relative bg-gradient-to-br from-pink-400 via-pink-500 to-rose-600 text-white px-16 sm:px-20 md:px-24 py-10 sm:py-12 md:py-14 rounded-full font-black shadow-[0_10px_40px_rgba(236,72,153,0.4)] hover:shadow-[0_20px_60px_rgba(236,72,153,0.6)] transition-all duration-300 border-4 sm:border-[6px] border-pink-300 overflow-hidden"
            style={{ 
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)'
            }}
          >
            <motion.span
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              Continue ✨
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (screen === 'celebration') {
    return (
      <div className="h-screen w-screen bg-gradient-to-br from-purple-300 via-purple-200 to-pink-300 flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden relative">
        <BunnyBackground />
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1, bounce: 0.5 }}
          className="text-center z-10 w-full flex-1 flex flex-col items-center justify-center px-4"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              y: [0, -10, 0]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mb-4 sm:mb-6 md:mb-8 relative w-[10rem] h-[10rem] sm:w-[12rem] sm:h-[12rem] md:w-[16rem] md:h-[16rem] lg:w-[18rem] lg:h-[18rem]"
          >
            <Image
              src="/heartbunny.gif"
              alt="Heart Bunny"
              fill
              className="object-contain"
              unoptimized
            />
          </motion.div>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-bold text-pink-600 mb-4 sm:mb-6 md:mb-8 drop-shadow-lg">
            Yay! 💖
          </h1>
          <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-gray-800 mb-3 sm:mb-4 md:mb-6 font-semibold drop-shadow-md">
            See you te!!! 🐰✨
          </p>
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-gray-700 font-medium drop-shadow-sm">
            Tuloy na ang lovestory natin 💕
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-purple-200 via-purple-300 to-pink-200 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <BunnyBackground />
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -30, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-3 left-3 sm:top-5 sm:left-5 w-[7rem] h-[7rem] sm:w-[8rem] sm:h-[8rem] md:w-[9rem] md:h-[9rem] lg:w-[10rem] lg:h-[10rem] opacity-40 z-0"
      >
        <Image
          src="/222.gif"
          alt="Bunny"
          fill
          className="object-contain"
          unoptimized
        />
      </motion.div>
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-[7rem] h-[7rem] sm:w-[8rem] sm:h-[8rem] md:w-[9rem] md:h-[9rem] lg:w-[10rem] lg:h-[10rem] opacity-40 z-0"
      >
        <Image
          src="/222.gif"
          alt="Bunny"
          fill
          className="object-contain"
          unoptimized
        />
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 right-1/4 w-[6rem] h-[6rem] sm:w-[7rem] sm:h-[7rem] md:w-[8rem] md:h-[8rem] lg:w-[9rem] lg:h-[9rem] opacity-30 z-0"
      >
        <Image
          src="/222.gif"
          alt="Bunny"
          fill
          className="object-contain"
          unoptimized
        />
      </motion.div>
      <div className="text-center w-full flex-1 flex flex-col items-center justify-center relative z-10 px-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.6, duration: 0.8 }}
          className="mb-4 sm:mb-6 md:mb-8 relative w-[8rem] h-[8rem] sm:w-[10rem] sm:h-[10rem] md:w-[14rem] md:h-[14rem] lg:w-[16rem] lg:h-[16rem]"
        >
          <Image
            src="/222.gif"
            alt="Bunny Heart"
            fill
            className="object-contain"
            unoptimized
          />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-pink-600 mb-6 sm:mb-8 md:mb-10 drop-shadow-lg leading-tight px-2"
        >
          Pwede ka ba ayain sa date this upcoming Valentines Day sa 501 Cafe? 💖
        </motion.h1>
        <div className="min-h-[4rem] sm:min-h-[5rem] md:min-h-[6rem] mb-6 sm:mb-8 md:mb-10 w-full">
          <AnimatePresence mode="wait">
            {noClickCount > 0 && noClickCount < 6 && (
              <motion.p
                key={noClickCount}
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-800 font-semibold drop-shadow-sm"
              >
                {noMessages[noClickCount - 1]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <div className="flex flex-col sm:flex-row gap-12 sm:gap-16 md:gap-20 justify-center items-center w-full px-2 mt-4 relative">
          <motion.button
            key="yes-button"
            animate={{ scale: yesButtonScale }}
            whileHover={{ scale: yesButtonScale * 1.05, y: -5 }}
            whileTap={{ scale: yesButtonScale * 0.95 }}
            onClick={handleYesClick}
            className="relative bg-gradient-to-br from-green-400 via-green-500 to-emerald-600 text-white px-16 sm:px-20 md:px-24 py-10 sm:py-12 md:py-14 rounded-full font-black shadow-[0_10px_40px_rgba(34,197,94,0.4)] hover:shadow-[0_20px_60px_rgba(34,197,94,0.6)] transition-all duration-300 border-4 sm:border-[6px] border-green-300 overflow-hidden m-2 sm:m-3 md:m-4"
            style={{ 
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)'
            }}
          >
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              Yes 💘
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </motion.button>
          <AnimatePresence>
            {noClickCount < 5 && (
              <motion.button
                key="no-button"
                initial={{ opacity: 1, scale: 1 }}
                animate={{ 
                  scale: Math.max(0.5, 1 - noClickCount * 0.12),
                  x: noClickCount > 0 ? `${noButtonPosition.x}vw` : 0,
                  y: noClickCount > 0 ? `${noButtonPosition.y}vh` : 0,
                  rotate: noClickCount * 3
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                exit={{ opacity: 0, scale: 0, rotate: 180, y: -100, transition: { duration: 0.6, ease: "backIn" } }}
                whileHover={{ scale: Math.max(0.55, 1.05 - noClickCount * 0.12), y: -5 }}
                whileTap={{ scale: Math.max(0.45, 0.95 - noClickCount * 0.12) }}
                onClick={handleNoClick}
                className={`${noClickCount > 0 ? 'absolute' : 'relative'} bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600 text-white px-16 sm:px-20 md:px-24 py-10 sm:py-12 md:py-14 rounded-full font-black shadow-[0_10px_40px_rgba(107,114,128,0.4)] hover:shadow-[0_20px_60px_rgba(107,114,128,0.6)] transition-all duration-300 border-4 sm:border-[6px] border-gray-300 m-2 sm:m-3 md:m-4`}
                style={{ 
                  textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)'
                }}
              >
                <span className="relative z-10">No 😢</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
