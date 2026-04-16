import HeroSection from '../components/HeroSection';
import { motion } from 'framer-motion';

export default function Home() {
    return (
        <div className="w-full min-h-screen">
            <HeroSection />

            {/* Short placeholder for additional sections if needed */}
            <div className="max-w-7xl mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="text-4xl font-bold mb-4 font-serif">Welcome to the Future of Skincare</h2>
                    <p className="text-text-muted max-w-2xl mx-auto mb-12">
                        Experience clinical-grade skin analysis from the comfort of your home.
                        Our AI understands your unique skin profile to recommend exactly what you need.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
