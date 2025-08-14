import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="accueil" className="relative h-screen overflow-hidden bg-gradient-to-r from-blue-900 to-indigo-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute w-96 h-96 rounded-full bg-blue-700/20 blur-3xl"
          animate={{
            x: ['-20%', '5%', '-10%'],
            y: ['5%', '15%', '0%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        <motion.div 
          className="absolute w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl"
          animate={{
            x: ['90%', '70%', '95%'],
            y: ['10%', '30%', '20%'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        <motion.div 
          className="absolute w-96 h-96 rounded-full bg-blue-400/20 blur-3xl"
          animate={{
            x: ['30%', '55%', '35%'],
            y: ['60%', '45%', '70%'],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      </div>
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="text-blue-300 font-medium inline-block px-4 py-1.5 bg-blue-900/50 rounded-full text-sm backdrop-blur-sm mb-4">
              Experts en développement web
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Finalisez votre site web avec <br />
            <span className="text-blue-300">excellence et précision</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-blue-100/80 max-w-2xl mx-auto mb-10"
          >
            Nous transformons votre projet web en une plateforme performante et attractive,
            prête à conquérir votre marché cible.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col md:flex-row justify-center items-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 text-lg font-medium rounded-full bg-white text-blue-900 hover:bg-blue-50 transition-colors duration-300 w-full md:w-auto"
            >
              Commencer maintenant
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 text-lg font-medium rounded-full border-2 border-white/30 text-white hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm w-full md:w-auto"
            >
              En savoir plus
            </motion.button>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            y: [0, 10, 0],
          }}
          transition={{
            y: {
              duration: 2,
              repeat: Infinity,
              repeatType: 'loop',
            },
            opacity: {
              delay: 2,
              duration: 1,
            }
          }}
        >
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center items-start p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
