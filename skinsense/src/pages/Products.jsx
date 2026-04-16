import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { productData } from '../utils/productData';
import ProductCard from '../components/ProductCard';

export default function Products() {
    const [filter, setFilter] = useState('All');
    const [sort, setSort] = useState('Default');
    const [loading, setLoading] = useState(true);

    const conditions = ['All', 'Acne', 'Dark Circles', 'Hyperpigmentation', 'Dry Skin'];
    const sorts = ['Default', 'Price Low-High', 'Price High-Low', 'Top Rated'];

    useEffect(() => {
        // Simulate API fetch delay
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    let filteredProducts = filter === 'All'
        ? [...productData]
        : productData.filter(p => p.conditions.includes(filter));

    if (sort === 'Price Low-High') filteredProducts.sort((a, b) => a.price - b.price);
    if (sort === 'Price High-Low') filteredProducts.sort((a, b) => b.price - a.price);
    if (sort === 'Top Rated') filteredProducts.sort((a, b) => b.rating - a.rating);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col items-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-text-primary inline-block relative">
                    Our Products
                    <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-pink to-accent-cyan rounded-full"></div>
                </h1>
                <p className="text-text-muted text-center max-w-2xl mt-4">
                    Curated formulations designed to target your specific skin concerns with clinical efficacy.
                </p>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-white/50 backdrop-blur-xl p-4 rounded-full border-2 border-[#ffaebe] shadow-[0_8px_30px_rgba(255,172,186,0.2)]">
                {/* Conditions */}
                <div className="flex flex-wrap items-center gap-2 justify-center">
                    <span className="text-sm text-[#a14a68] mr-2 font-bold tracking-wide uppercase">Filter:</span>
                    {conditions.map(c => (
                        <button
                            key={c}
                            onClick={() => setFilter(c)}
                            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 transform active:scale-95 ${filter === c
                                    ? 'bg-gradient-to-r from-[#e44d71] to-[#b83464] text-white shadow-[0_4px_15px_rgba(184,52,100,0.4)] scale-105'
                                    : 'bg-white/60 text-[#7d2645] hover:text-[#e44d71] hover:bg-white hover:shadow-sm'
                                }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                {/* Sorting */}
                <div className="flex items-center gap-3 pr-2">
                    <span className="text-sm text-[#a14a68] font-bold tracking-wide uppercase">Sort:</span>
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="bg-white/80 border-2 border-[#ffcedb] hover:border-[#ffaebe] rounded-full px-5 py-2 text-sm text-[#7d2645] font-bold focus:outline-none focus:border-[#e44d71] appearance-none cursor-pointer pr-10 shadow-sm transition-colors bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23b83464%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-no-repeat bg-[position:right_15px_center]"
                    >
                        {sorts.map(s => <option key={s} value={s} className="bg-white text-[#7d2645] font-bold">{s}</option>)}
                    </select>
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="h-[450px] rounded-[20px] bg-[rgba(255,255,255,0.02)] border border-glass animate-pulse">
                            <div className="h-[200px] bg-[rgba(255,255,255,0.05)] rounded-t-[20px]" />
                            <div className="p-5">
                                <div className="w-20 h-4 bg-[rgba(255,255,255,0.05)] rounded mb-4" />
                                <div className="w-3/4 h-6 bg-[rgba(255,255,255,0.05)] rounded mb-4" />
                                <div className="w-full h-10 bg-[rgba(255,255,255,0.05)] rounded mb-6" />
                                <div className="w-1/3 h-6 bg-[rgba(255,255,255,0.05)] rounded" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {filteredProducts.map((product, index) => (
                        <motion.div key={product.id} variants={itemVariants}>
                            <ProductCard product={product} index={index} />
                        </motion.div>
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className="col-span-full py-20 text-center text-text-muted">
                            No products found for this filter.
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    );
}
