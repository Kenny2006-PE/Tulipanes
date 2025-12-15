'use client';

import { motion } from 'framer-motion';

const Tulipanes = () => {
  const tulipanes = Array.from({ length: 5 }, (_, i) => i);
  
  // Diferentes colores de tulipanes
  const colores = [
    { base: '#ec4899', oscuro: '#be185d', luz: '#f9a8d4' }, // Rosa
    { base: '#f43f5e', oscuro: '#be123c', luz: '#fda4af' }, // Rosa-rojo
    { base: '#fb7185', oscuro: '#e11d48', luz: '#fecdd3' }, // Rosa claro
    { base: '#db2777', oscuro: '#9f1239', luz: '#f9a8d4' }, // Rosa magenta
    { base: '#ec4899', oscuro: '#be185d', luz: '#f9a8d4' }, // Rosa
  ];
  
  // Alturas predefinidas para evitar Math.random()
  const alturas = [220, 260, 240, 270, 250];
  
  return (
    <div className="tulipanes-container">
      {tulipanes.map((index) => {
        const color = colores[index];
        const altura = alturas[index];
        const posicionBase = 8 + index * 10.5;
        
        return (
          <motion.div
            key={index}
            className="tulipan"
            animate={{
              rotate: [0, 3 + index * 0.5, -(3 + index * 0.5), 0],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 3.5 + index * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.3,
            }}
            style={{
              left: `${posicionBase}%`,
              zIndex: index % 2 === 0 ? 2 : 1,
            }}
          >
            {/* Tallo con movimiento */}
            <motion.div 
              className="tallo"
              style={{
                height: `${altura}px`,
                background: `linear-gradient(to bottom, #10b981 0%, #059669 50%, #047857 100%)`,
              }}
              animate={{
                scaleX: [1, 1.05, 0.95, 1],
              }}
              transition={{
                duration: 2.5 + index * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.2,
              }}
            >
              {/* Líneas del tallo para más realismo */}
              <div className="tallo-linea" style={{ top: '20%' }}></div>
              <div className="tallo-linea" style={{ top: '50%' }}></div>
              <div className="tallo-linea" style={{ top: '80%' }}></div>
            </motion.div>
            
            {/* Hoja izquierda con animación compleja */}
            <motion.div 
              className="hoja hoja-izq"
              animate={{
                rotate: [-50, -45, -52, -50],
                scaleX: [1, 1.1, 0.95, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.15,
              }}
              style={{
                top: `${altura * 0.5}px`,
              }}
            >
              <div className="hoja-vena"></div>
            </motion.div>
            
            {/* Hoja derecha con animación compleja */}
            <motion.div 
              className="hoja hoja-der"
              animate={{
                rotate: [50, 45, 52, 50],
                scaleX: [1, 1.1, 0.95, 1],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.2,
              }}
              style={{
                top: `${altura * 0.65}px`,
              }}
            >
              <div className="hoja-vena"></div>
            </motion.div>
            
            {/* Flor con pétalos animados individualmente */}
            <motion.div 
              className="flor"
              animate={{
                rotate: [0, 2, -2, 0],
                scale: [1, 1.02, 0.98, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.1,
              }}
            >
              {/* Pétalos */}
              {[0, 1, 2, 3, 4, 5].map((petalIndex) => (
                <div
                  key={`petalo-${petalIndex}`}
                  className="petalo petalo-exterior"
                  style={{
                    background: `linear-gradient(135deg, ${color.luz} 0%, ${color.base} 50%, ${color.oscuro} 100%)`,
                    transform: `rotate(${petalIndex * 60}deg) translateY(-25px)`,
                    transformOrigin: 'center bottom',
                  }}
                >
                  <div className="petalo-brillo"></div>
                </div>
              ))}
              
              {/* Centro de la flor */}
              <div className="centro-flor"></div>
              
            </motion.div>
            
            {/* Sombra del tulipán */}
            <motion.div
              className="tulipan-sombra"
              animate={{
                scaleX: [1, 1.2, 1],
                opacity: [0.3, 0.2, 0.3],
              }}
              transition={{
                duration: 3.5 + index * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.3,
              }}
            />
          </motion.div>
        );
      })}
      
      {/* Mariposa volando */}
      <motion.div
        className="mariposa"
        animate={{
          x: [0, 300, 0],
          y: [-100, -180, -100],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 100 100">
          <ellipse cx="30" cy="45" rx="18" ry="22" fill="#FF69B4" opacity="0.85"/>
          <ellipse cx="70" cy="45" rx="18" ry="22" fill="#FF1493" opacity="0.85"/>
          <rect x="48" y="35" width="4" height="40" fill="#8B4513" rx="2"/>
        </svg>
      </motion.div>
    </div>
  );
};

export default Tulipanes;
