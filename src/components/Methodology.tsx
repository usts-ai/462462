import React from 'react';
import { motion } from 'framer-motion';

const Methodology: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Audit complet',
      description: 'Analyse approfondie de votre site web actuel pour identifier les forces, faiblesses et opportunités d\'amélioration.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Planification stratégique',
      description: 'Élaboration d\'un plan d\'action détaillé basé sur les résultats de l\'audit et les objectifs à atteindre.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Développement',
      description: 'Mise en œuvre des améliorations techniques et fonctionnelles selon le plan établi, avec un suivi régulier.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
    {
      number: '04',
      title: 'Tests et optimisations',
      description: 'Phase de tests rigoureux et d\'optimisations pour garantir performances, compatibilité et expérience utilisateur.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        </svg>
      ),
    },
    {
      number: '05',
      title: 'Déploiement',
      description: 'Mise en ligne de la version finale avec surveillance attentive pour assurer une transition fluide.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 11l7-7 7 7M5 19l7-7 7 7" />
        </svg>
      ),
    },
    {
      number: '06',
      title: 'Suivi et maintenance',
      description: 'Accompagnement post-déploiement pour assurer la performance continue et l\'évolution de votre site web.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring" as const, 
        stiffness: 100 
      }
    }
  };

  return (
    <section id="methodologie" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-medium inline-block px-4 py-1.5 bg-blue-50 rounded-full text-sm mb-4">
            Notre Méthodologie
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Une approche structurée pour des résultats garantis
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nous suivons un processus rigoureux et éprouvé pour transformer votre site web en une plateforme 
            performante et parfaitement adaptée à vos objectifs.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="flex flex-col items-start"
            >
              <div className="flex items-center mb-5">
                <span className="text-4xl font-bold text-blue-600/20 mr-4">{step.number}</span>
                <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 relative py-8"
        >
          <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto bg-white px-4">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Prêt à transformer votre projet web ?</h3>
              <p className="text-gray-600">Discutons de la façon dont nous pouvons finaliser votre site internet.</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 text-base font-medium rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300 whitespace-nowrap"
            >
              Demander un devis gratuit
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Methodology;
