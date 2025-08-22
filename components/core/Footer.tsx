import React from 'react';
import { motion } from 'framer-motion';
import TextGlitch from './TextGlitch';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900/80 backdrop-blur-lg border-t border-cyan-500/20 text-center py-8 sm:py-12">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}>
                <TextGlitch text="ELITE.AI" hoverText="NEURAL.CODE" isSmall />
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }} className="text-xs sm:text-sm text-cyan-400 mt-4">
                A Modern AI-Powered Application
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.4 }} className="text-xs sm:text-sm text-slate-400 mt-2">
                Developed by RAJ
            </motion.p>
        </footer>
    );
};

export default Footer;
