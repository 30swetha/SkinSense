import { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const { user, logout } = useAuth();
    const { totalItems } = useCart();
    const { wishlist } = useWishlist();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'Analysis', path: '/analysis' },
        { name: 'Dashboard', path: '/dashboard' },
        ...(user 
            ? [{ name: 'Log Out', path: '#logout' }] 
            : [{ name: 'Login', path: '/login' }])
    ];

    const variants = {
        hidden: { y: -100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                when: "beforeChildren",
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: -20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
    };

    return (
        <>
            <motion.nav
                initial="hidden"
                animate="visible"
                variants={variants}
                className={`fixed top-4 left-0 z-[1000] w-full px-4 transition-all duration-400 pointer-events-none`}
            >
                <div className={`mx-auto w-full max-w-[1400px] pointer-events-auto rounded-[50px] transition-all duration-500
          ${isScrolled
                        ? 'bg-[rgba(20,5,12,0.95)] shadow-[0_8px_32px_rgba(255,107,157,0.2)] border-b border-[rgba(255,107,157,0.1)]'
                        : 'bg-[rgba(255,107,157,0.08)] backdrop-blur-xl shadow-[0_4px_30px_rgba(255,107,157,0.15)] border border-[rgba(255,107,157,0.2)]'
                    }
          px-6 py-3 md:px-10 flex justify-between items-center`}
                >
                {/* Logo */}
                <motion.div variants={itemVariants} className="flex z-10 justify-start items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                    <div className="w-2 h-2 rounded-full bg-accent-pink animate-[pulse_2s_ease-in-out_infinite]" />
                    <span className="text-xl md:text-2xl font-bold text-text-primary tracking-wide">
                        Skin<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-cyan">wise</span>
                    </span>
                </motion.div>

                {/* Desktop Links - Absolutely Centered */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 z-0 items-center justify-center gap-6 xl:gap-8">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <motion.div variants={itemVariants} key={link.name} whileHover={{ y: -1 }}>
                                <NavLink
                                    to={link.path !== '#logout' ? link.path : '#'}
                                    onClick={(e) => {
                                        if (link.path === '#logout') {
                                            e.preventDefault();
                                            logout();
                                            navigate('/login');
                                        }
                                    }}
                                    className={`relative px-2 text-sm whitespace-nowrap font-medium tracking-wide transition-all duration-300 py-1
                    ${isActive && link.path !== '#logout' 
                        ? 'text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-pink-400 font-bold drop-shadow-[0_0_8px_rgba(255,107,157,0.4)]' 
                        : 'text-text-muted hover:text-accent-pink group'}`}
                                >
                                    {link.name}
                                    {/* Glowing underline on hover */}
                                    {!isActive && (
                                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent-pink opacity-0 transition-all duration-300 group-hover:w-full group-hover:opacity-100 shadow-[0_0_8px_rgba(255,107,157,0.6)]" />
                                    )}
                                </NavLink>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Right Icons */}
                <motion.div variants={itemVariants} className="hidden lg:flex z-10 justify-end items-center gap-6">
                    <div className="relative cursor-pointer text-text-muted hover:text-text-primary transition-colors" onClick={() => navigate('/wishlist')}>
                        <FaHeart size={20} />
                        {wishlist?.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-accent-pink text-text-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {wishlist.length}
                            </span>
                        )}
                    </div>

                    <div className="relative cursor-pointer text-text-muted hover:text-text-primary transition-colors" onClick={() => {
                        if (!user) {
                            navigate('/login');
                        } else {
                            navigate('/cart');
                        }
                    }}>
                        <FaShoppingCart size={20} />
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-accent-pink text-text-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {totalItems}
                            </span>
                        )}
                    </div>

                    <div className="hidden md:block border-l border-glass pl-4 ml-2">
                        {user && (
                            <div
                                className="w-9 h-9 flex-shrink-0 rounded-full bg-gradient-to-br from-accent-pink to-accent-cyan flex items-center justify-center text-sm font-bold text-text-primary cursor-pointer shadow-[0_0_15px_rgba(0,212,255,0.3)] hover:scale-105 transition-transform"
                                onClick={() => navigate('/dashboard')}
                                title="Dashboard"
                            >
                                {user.name?.charAt(0).toUpperCase() || 'U'}
                            </div>
                        )}
                    </div>
                    {/* Mobile Menu Toggle */}
                </motion.div>

                <div className="flex lg:hidden z-10 justify-end">
                    <button
                        className="text-text-primary focus:outline-none"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <FaBars size={24} />
                    </button>
                </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[2000] bg-bg-primary/95 backdrop-blur-xl flex flex-col p-8"
                    >
                        <div className="flex justify-end mb-12">
                            <button onClick={() => setIsMobileMenuOpen(false)} className="text-text-primary">
                                <FaTimes size={30} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-6 text-2xl font-light">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 + 0.2 }}
                                >
                                    <NavLink
                                        to={link.path}
                                        className={({ isActive }) =>
                                            isActive ? 'text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-cyan font-bold' : 'text-text-primary'
                                        }
                                    >
                                        {link.name}
                                    </NavLink>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            className="mt-auto pt-8 border-t border-glass"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            {user ? (
                                <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/dashboard')}>
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-pink to-accent-cyan flex flex-shrink-0 items-center justify-center text-lg font-bold text-text-primary shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                                        {user.name?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <div>
                                        <div className="text-text-primary font-medium">{user.name}</div>
                                        <div className="text-text-muted text-sm text-ellipsis overflow-hidden">View Dashboard</div>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={() => navigate('/login')}
                                    className="w-full py-4 rounded-full bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold text-lg shadow-[0_0_20px_rgba(255,107,157,0.4)]"
                                >
                                    Login / Sign Up
                                </button>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
