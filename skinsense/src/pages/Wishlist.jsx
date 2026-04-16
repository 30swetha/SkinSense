import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
    const { wishlist } = useWishlist();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-primary mb-4 text-center">My Wishlist</h1>
            <p className="text-text-muted text-center mb-12">Products saved for later.</p>

            {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="text-6xl mb-6 animate-pulse">🤍</div>
                    <h2 className="text-xl font-bold text-text-primary mb-4">Your wishlist is empty</h2>
                    <button
                        onClick={() => navigate('/products')}
                        className="px-8 py-3 rounded-full border border-glass text-text-primary hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                    >
                        Explore Products
                    </button>
                </div>
            ) : (
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    {wishlist.map(product => (
                        <div key={product.id}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}
