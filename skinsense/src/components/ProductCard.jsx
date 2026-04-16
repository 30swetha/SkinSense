import { motion } from 'framer-motion';
import { FaHeart, FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, index = 0 }) {
    const { user } = useAuth();
    const { addItem } = useCart();
    const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
    const navigate = useNavigate();

    const isWished = isInWishlist(product.id);

    // Mock checking severity match if logged in
    let matchScore = null;
    if (user) {
        const passportData = JSON.parse(localStorage.getItem('beauty_passport') || '[]');
        const latestScan = passportData[passportData.length - 1];

        // Very simple mock logic: exact score logic not strictly specified for the card, 
        // so just pick a random high percentage for demo if conditions match
        if (latestScan && product.conditions.some(c =>
            (c === 'Acne' && latestScan.acne > 20) ||
            (c === 'Dark Circles' && latestScan.dark_circles > 20) ||
            (c === 'Hyperpigmentation' && latestScan.hyperpigmentation > 20)
        )) {
            matchScore = 87 + (product.id.charCodeAt(product.id.length - 1) % 10); // deterministic random
        }
    }

    const handleAddToCart = (e) => {
        e.stopPropagation();
        if (!user) {
            toast.error('Please login to add to cart');
            navigate('/login');
            return;
        }
        addItem(product);
        toast.success(`Added ${product.name} to cart`);
    };

    const handleWishlist = (e) => {
        e.stopPropagation();
        toggleWishlist(product);
        if (!isWished) {
            toast.success('Added to wishlist');
        }
    };

    return (
        <div style={{ animation: `float-up-down 5s ease-in-out infinite ${index * 0.2}s` }} className="h-full">
            <motion.div
                className="relative group bg-gradient-to-b from-[#ffe4eb] to-[#ffcedb] rounded-[28px] border border-white/60 cursor-pointer flex flex-col h-full transition-all duration-300 shadow-[0_8px_30px_rgba(255,172,186,0.15)] p-3"
                whileHover={{ scale: 1.03, boxShadow: '0 20px 40px rgba(255,172,186,0.3)' }}
                onClick={() => navigate(`/product/${product.id}`)}
            >
                {/* Inner Image Container with Light Padding/Background */}
                <div className="w-full h-[220px] bg-white/70 backdrop-blur-md rounded-[20px] overflow-hidden relative border border-white/50">
                    <motion.img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
                    />
                    <button
                        onClick={handleWishlist}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur text-text-primary flex items-center justify-center hover:bg-white transition-colors z-10 shadow-sm"
                    >
                        <motion.div whileTap={{ scale: 0.8 }}>
                            {isWished ? <FaHeart className="text-accent-pink" /> : <FaRegHeart />}
                        </motion.div>
                    </button>
                    {/* Floating condition tags over image */}
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 pr-2">
                        {product.conditions.map(c => (
                            <span key={c} className="px-2 py-1 text-[9px] uppercase tracking-wider font-bold rounded-full bg-white/80 backdrop-blur text-[#a13b62] shadow-sm">
                                {c}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Text Content */}
                <div className="px-2 pt-4 pb-2 flex flex-col flex-1">
                    <h3 className="text-[#7d2645] font-bold text-[18px] mb-1.5 group-hover:text-[#b83464] transition-colors">{product.name}</h3>
                    <p className="text-[#a14a68] text-[13px] leading-tight line-clamp-2 mb-4 flex-1">
                        {product.description}
                    </p>

                    {matchScore && (
                        <div className="mb-4">
                            <div className="flex justify-between text-[11px] mb-1">
                                <span className="text-[#c13b6b] font-bold">✨ {matchScore}% Match for your skin</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/60 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-[#ffa4b6] to-[#e44d71]" style={{ width: `${matchScore}%` }}></div>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center justify-between mt-auto pt-2">
                        <span className="text-[#7d2645] font-extrabold text-[19px]">₹{product.price}</span>
                        <button
                            onClick={handleAddToCart}
                            className="px-5 py-2 rounded-full bg-white/90 text-[#7d2645] text-sm font-bold shadow-[0_4px_15px_rgba(255,172,186,0.3)] hover:bg-white hover:shadow-[0_4px_20px_rgba(255,172,186,0.5)] border border-white transition-all transform active:scale-95"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
