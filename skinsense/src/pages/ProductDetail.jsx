import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaRegHeart, FaArrowLeft, FaStar } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { productData } from '../utils/productData';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addItem } = useCart();
    const { wishlist, toggleWishlist, isInWishlist } = useWishlist();

    const product = productData.find(p => p.id === id);

    if (!product) {
        return <div className="min-h-screen pt-32 text-center text-text-primary">Product not found</div>;
    }

    const isWished = isInWishlist(product.id);

    const handleAddToCart = () => {
        if (!user) {
            toast.error('Please login to add to cart');
            navigate('/login');
            return;
        }
        addItem(product);
        toast.success(`Added ${product.name} to cart`);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-6xl mx-auto">
      <button 
        onClick={() => navigate('/products')}
        className="flex items-center gap-2 text-text-muted hover:text-text-primary mb-8 transition-colors"
      >
        <FaArrowLeft /> Back to Products
      </button>

      <div className="flex flex-col md:flex-row gap-12 items-start">
        {/* Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-1/2 relative rounded-[30px] overflow-hidden bg-[rgba(255,255,255,0.02)] border border-glass"
        >
          <img src={product.image} alt={product.name} className="w-full h-auto aspect-square object-cover" />
          <button 
            onClick={() => toggleWishlist(product)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-bg-primary/40 backdrop-blur border border-glass text-text-primary flex items-center justify-center hover:bg-bg-primary/60 transition-colors"
          >
            {isWished ? <FaHeart className="text-accent-pink text-xl" /> : <FaRegHeart className="text-xl" />}
          </button>
        </motion.div>

        {/* Details */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="w-full md:w-1/2 flex flex-col pt-4"
        >
          <div className="flex gap-2 mb-4">
            {product.conditions.map(c => (
              <span key={c} className="px-3 py-1 text-xs uppercase tracking-wider font-bold rounded-full bg-gradient-to-r from-accent-pink/20 to-accent-cyan/20 text-text-primary border border-glass">
                For {c}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-serif font-bold text-text-primary mb-4 leading-tight">{product.name}</h1>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-accent-gold"><FaStar/><FaStar/><FaStar/><FaStar/><FaStar className="text-glass" /></div>
            <span className="text-text-primary font-bold">{product.rating}</span>
            <span className="text-text-muted text-sm">(128 Reviews)</span>
          </div>

          <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-pink to-accent-cyan mb-8">
            ₹{product.price}
          </div>

          <p className="text-text-muted text-lg leading-relaxed mb-10">
            {product.description}
          </p>

          <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              className="flex-1 py-4 rounded-xl bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold text-lg shadow-[0_4px_20px_rgba(255,107,157,0.4)] hover:-translate-y-1 transition-transform"
            >
              Add to Cart
            </button>
          </div>
          
          <div className="mt-8 border-t border-glass pt-6 flex flex-col gap-3 text-sm text-text-muted">
            <div className="flex items-center gap-3"><FaCheckCircle className="text-accent-cyan" /> Clinically Tested</div>
            <div className="flex items-center gap-3"><FaCheckCircle className="text-accent-cyan" /> Dermatologist Approved</div>
            <div className="flex items-center gap-3"><FaCheckCircle className="text-accent-cyan" /> Vegan & Cruelty-Free</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
