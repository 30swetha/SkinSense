import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';
import { useCounter } from '../hooks/useCounter';

const StatItem = ({ label, end, suffix, duration = 2000 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const count = useCounter(end, duration, isInView);

    return (
        <div ref={ref} className="flex flex-col items-center p-6 bg-white/40 backdrop-blur-md border-2 border-[#7d2645] rounded-3xl w-full md:w-[240px] shadow-[0_8px_30px_rgba(125,38,69,0.15)] hover:scale-105 transition-transform duration-300">
            <div className="text-3xl md:text-4xl font-extrabold text-[#7d2645] mb-2">
                {count.toLocaleString()}{suffix}
            </div>
            <div className="text-xs font-bold text-[#b83464] tracking-widest uppercase">{label}</div>
        </div>
    );
};

export default function HeroSection() {
    const navigate = useNavigate();

    const titleWordsLine1 = "Know Your Skin.".split(" ");
    const titleWordsLine2 = "Transform Your".split(" ");
    const titleWordsLine3 = "Journey.".split(" ");

    const wordAnimation = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } }
    };

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20">
            {/* Background Mesh */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-pink/20 rounded-full blur-[120px] mix-blend-screen animate-[float_10s_ease-in-out_infinite_alternate]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-cyan/20 rounded-full blur-[120px] mix-blend-screen animate-[float_12s_ease-in-out_infinite_alternate-reverse]" />
                <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-purple-500/15 rounded-full blur-[100px] mix-blend-screen animate-[float_8s_ease-in-out_infinite_alternate]" />

                {/* CSS Noise Texture */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
            </div>

            {/* Floating 3D Orbs (Pure CSS) */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute w-[500px] h-[500px] top-[-100px] left-[-100px] rounded-full opacity-15 blur-[80px] animate-[float1_8s_infinite] bg-[radial-gradient(circle,#ff6b9d,transparent_70%)]" />
                <div className="absolute w-[400px] h-[400px] top-[30%] right-[-50px] rounded-full opacity-10 blur-[60px] animate-[float2_10s_infinite] bg-[radial-gradient(circle,#00d4ff,transparent_70%)]" />
                <div className="absolute w-[300px] h-[300px] bottom-[-50px] left-[30%] rounded-full opacity-[0.08] blur-[70px] animate-[float3_12s_infinite] bg-[radial-gradient(circle,#a855f7,transparent_70%)]" />
            </div>

            {/* Floating Chips */}
            <div className="absolute inset-0 z-0 hidden lg:block pointer-events-none">
                <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="absolute top-[25%] left-[15%] py-2 px-5 rounded-full bg-white/20 border border-text-primary text-text-primary font-bold text-sm backdrop-blur-md shadow-[0_0_15px_rgba(61,39,58,0.15)]">Acne</motion.div>
                <motion.div animate={{ y: [0, 25, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }} className="absolute top-[60%] right-[15%] py-2 px-5 rounded-full bg-white/20 border border-text-primary text-text-primary font-bold text-sm backdrop-blur-md shadow-[0_0_15px_rgba(61,39,58,0.15)]">Dark Circles</motion.div>
                <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }} className="absolute bottom-[30%] left-[20%] py-2 px-5 rounded-full bg-white/20 border border-text-primary text-text-primary font-bold text-sm backdrop-blur-md shadow-[0_0_15px_rgba(61,39,58,0.15)]">Hyperpigmentation</motion.div>
                <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute top-[20%] right-[25%] py-2 px-5 rounded-full bg-white/20 border border-text-primary text-text-primary font-bold text-sm backdrop-blur-md shadow-[0_0_15px_rgba(61,39,58,0.15)]">Dry Skin</motion.div>
            </div>

            {/* Floating Product Cards (Desktop only) */}
            <div className="absolute inset-0 z-0 hidden xl:block pointer-events-none">
                <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ rotate: 0, scale: 1.05, filter: 'drop-shadow(0 0 20px rgba(125,38,69,0.3))' }}
                    className="absolute top-[30%] left-[5%] w-[160px] p-3 rounded-3xl bg-white/50 border-[3px] border-[#7d2645] backdrop-blur-xl pointer-events-auto cursor-pointer shadow-[0_8px_20px_rgba(125,38,69,0.2)]"
                    style={{ rotate: '-8deg' }}
                    onClick={() => navigate('/products')}
                >
                    <div className="w-full h-[120px] rounded-xl bg-bg-secondary mb-3 overflow-hidden">
                        <img src="https://m.media-amazon.com/images/I/615DOoCI6xL.jpg" alt="Serum" className="w-full h-full object-cover opacity-80" />
                    </div>
                    <p className="text-text-primary font-semibold text-sm">Glow Serum</p>
                    <p className="text-[#a14a68] font-bold text-sm mt-1">₹899</p>
                </motion.div>

                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    whileHover={{ rotate: 0, scale: 1.05, filter: 'drop-shadow(0 0 20px rgba(125,38,69,0.3))' }}
                    className="absolute bottom-[25%] right-[5%] w-[160px] p-3 rounded-3xl bg-white/50 border-[3px] border-[#7d2645] backdrop-blur-xl pointer-events-auto cursor-pointer shadow-[0_8px_20px_rgba(125,38,69,0.2)]"
                    style={{ rotate: '6deg' }}
                    onClick={() => navigate('/products')}
                >
                    <div className="w-full h-[120px] rounded-xl bg-bg-secondary mb-3 overflow-hidden">
                        <img src="https://plumgoodness.com/cdn/shop/files/01_92665dbf-af1f-467c-961f-6ecd086dc890.webp?v=1745572197&width=1214" alt="Cream" className="w-full h-full object-cover opacity-80" />
                    </div>
                    <p className="text-text-primary font-semibold text-sm">Repair Cream</p>
                    <p className="text-[#a14a68] font-bold text-sm mt-1">₹1299</p>
                </motion.div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-8"
                >
                    <span className="inline-block py-1.5 px-4 rounded-full bg-[rgba(255,255,255,0.03)] border border-glass text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-cyan text-sm font-semibold tracking-wider backdrop-blur-md">
                        ✦ AI-Powered Skincare
                    </span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl font-bold leading-tight md:leading-snug mb-6 flex flex-col items-center"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                >
                    <div className="flex flex-wrap justify-center gap-2 md:gap-4 overflow-hidden py-1">
                        {titleWordsLine1.map((word, i) => (
                            <motion.span key={i} variants={wordAnimation} className="text-text-primary drop-shadow-md">
                                {word}
                            </motion.span>
                        ))}
                    </div>
                    <div className="flex flex-wrap justify-center gap-2 md:gap-4 overflow-hidden py-1">
                        {titleWordsLine2.map((word, i) => (
                            <motion.span key={i} variants={wordAnimation} className="text-text-primary drop-shadow-md">
                                {word}
                            </motion.span>
                        ))}
                        {titleWordsLine3.map((word, i) => (
                            <motion.span key={i} variants={wordAnimation} className="text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-cyan pr-2 pb-2 drop-shadow-sm">
                                {word}
                            </motion.span>
                        ))}
                    </div>
                </motion.h1>

                <motion.p
                    className="text-text-muted text-base md:text-lg max-w-[500px] mb-10 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                >
                    AI-powered skin analysis that learns, adapts, and grows with you — your personal skincare ecosystem.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.6 }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,107,157,0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/analysis')}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold tracking-wide transition-all"
                    >
                        Analyse My Skin
                    </motion.button>

                    <motion.button
                        whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/products')}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-glass border border-[rgba(255,255,255,0.15)] text-text-primary font-semibold tracking-wide transition-all hover:border-accent-cyan group relative overflow-hidden"
                    >
                        <span className="relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent-pink group-hover:to-accent-cyan transition-colors duration-300">
                            Shop Products
                        </span>
                    </motion.button>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    className="mt-16 w-full max-w-4xl flex flex-col md:flex-row justify-center items-center gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6, duration: 0.8 }}
                >
                    <StatItem label="Active Users" end={10000} suffix="+" />
                    <StatItem label="Accuracy Rate" end={98} suffix="%" />
                    <StatItem label="Conditions Detected" end={3} suffix="" />
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-primary/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 1, 0.3], y: [0, 10, 0] }}
                transition={{ delay: 2, duration: 2, repeat: Infinity }}
            >
                <FaChevronDown size={24} />
            </motion.div>
        </div>
    );
}
