'use client';

import { motion } from "framer-motion";
import Tulipanes from "./components/Tulipanes";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-300 to-rose-300 overflow-hidden relative">
      <motion.div
        className="hello-kitty-svg kitty-1"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <ellipse cx="60" cy="65" rx="35" ry="32" fill="white"/>
          <circle cx="48" cy="60" r="4" fill="black"/>
          <circle cx="72" cy="60" r="4" fill="black"/>
          <ellipse cx="60" cy="70" rx="3" ry="2" fill="#FFD700"/>
          <path d="M60 70 L58 75 L60 73 L62 75 Z" fill="black"/>
          <circle cx="20" cy="40" r="15" fill="white"/>
          <circle cx="100" cy="40" r="15" fill="white"/>
          <path d="M53 55 Q48 58 53 61" stroke="black" strokeWidth="1.5" fill="none"/>
          <path d="M67 55 Q72 58 67 61" stroke="black" strokeWidth="1.5" fill="none"/>
          <circle cx="45" cy="50" r="8" fill="#FF69B4"/>
          <circle cx="75" cy="50" r="8" fill="#FF69B4"/>
          <path d="M60 75 Q55 78 50 76" stroke="#FF1493" strokeWidth="1.5" fill="none"/>
          <path d="M60 75 Q65 78 70 76" stroke="#FF1493" strokeWidth="1.5" fill="none"/>
        </svg>
      </motion.div>

      <motion.div
        className="hello-kitty-svg kitty-2"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -5, 5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <svg width="100" height="100" viewBox="0 0 120 120" fill="none">
          <ellipse cx="60" cy="65" rx="35" ry="32" fill="white"/>
          <circle cx="48" cy="60" r="4" fill="black"/>
          <circle cx="72" cy="60" r="4" fill="black"/>
          <ellipse cx="60" cy="70" rx="3" ry="2" fill="#FFD700"/>
          <path d="M60 70 L58 75 L60 73 L62 75 Z" fill="black"/>
          <circle cx="20" cy="40" r="15" fill="white"/>
          <circle cx="100" cy="40" r="15" fill="white"/>
          <path d="M53 55 Q48 58 53 61" stroke="black" strokeWidth="1.5" fill="none"/>
          <path d="M67 55 Q72 58 67 61" stroke="black" strokeWidth="1.5" fill="none"/>
          <circle cx="45" cy="50" r="8" fill="#FF69B4"/>
          <circle cx="75" cy="50" r="8" fill="#FF69B4"/>
          <path d="M60 75 Q55 78 50 76" stroke="#FF1493" strokeWidth="1.5" fill="none"/>
          <path d="M60 75 Q65 78 70 76" stroke="#FF1493" strokeWidth="1.5" fill="none"/>
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg mb-4 titulo-principal">
            Feliz 13 de Diciembre
          </h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-3xl md:text-4xl font-semibold text-pink-800 drop-shadow-md"
          >
            Dia de Regalar Tulipanes
          </motion.h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="relative w-full h-[500px] mb-12"
        >
          <Tulipanes />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="max-w-3xl mx-auto bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 mensaje-container"
        >
          <div className="space-y-6 text-center">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="text-xl md:text-2xl text-pink-700 font-medium leading-relaxed"
            >
              Perdon por olvidarme, pero mejor tarde que nunca no? jaja,
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 1 }}
              className="text-lg md:text-xl text-gray-700 leading-relaxed"
            >
              Quiero que sepas lo importante que eres para mi, te amo demasiado y espero algun dia poder llegar a ser algo mas contigo, pero por el momento, me encanta pasar el tiempo contigo de cualquier manera
            </motion.p>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 3, duration: 0.5, type: "spring" }}
              className="mt-8 flex justify-center"
            >
              <svg width="80" height="80" viewBox="0 0 100 100">
                <path d="M50 85C50 85 20 60 20 40C20 25 30 15 40 15C45 15 50 20 50 20C50 20 55 15 60 15C70 15 80 25 80 40C80 60 50 85 50 85Z" fill="#FF1493" stroke="#C71585" strokeWidth="2"/>
              </svg>
            </motion.div>
          </div>
        </motion.div>

        <div className="corazones-container">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="corazon-svg"
              initial={{ y: "100vh", x: i * 150 }}
              animate={{
                y: "-100vh",
                x: [i * 150, i * 150 + 50, i * 150 - 50, i * 150],
                rotate: [0, 360],
              }}
              transition={{
                duration: 10 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "linear",
              }}
            >
              <svg width="30" height="30" viewBox="0 0 100 100">
                <path d="M50 85C50 85 20 60 20 40C20 25 30 15 40 15C45 15 50 20 50 20C50 20 55 15 60 15C70 15 80 25 80 40C80 60 50 85 50 85Z" fill="#FF1493"/>
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

