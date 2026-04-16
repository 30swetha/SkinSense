import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTrash, FaMinus, FaPlus, FaCheckCircle, FaLock, FaTruck, FaUndo } from 'react-icons/fa';

export default function Cart() {
    const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();
    const navigate = useNavigate();
    const [checkoutStep, setCheckoutStep] = useState(0); // 0=Cart, 1=Details, 2=Success

    const handlePlaceOrder = () => {
        // Save to local storage mock history
        const orders = JSON.parse(localStorage.getItem('skinsense_orders') || '[]');
        orders.push({
            id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
            date: new Date().toISOString(),
            amount: totalPrice,
            items: items.length
        });
        localStorage.setItem('skinsense_orders', JSON.stringify(orders));

        clearCart();
        setCheckoutStep(2);
    };

    const shipping = totalPrice > 999 ? 0 : 99;
    const finalTotal = totalPrice + shipping;

    if (checkoutStep === 2) {
        return (
            <div className="min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center">
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring" }}
                    className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[40px] p-12 text-center max-w-lg w-full flex flex-col items-center"
                >
                    {/* Confetti simulation with Framer */}
                    <div className="relative w-24 h-24 mb-8">
                        <motion.div initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }}>
                            <FaCheckCircle className="text-8xl text-accent-cyan" />
                        </motion.div>
                    </div>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-pink to-accent-cyan mb-2">Order Placed! 🎉</h1>
                    <p className="text-text-muted mb-8 text-lg">Your skincare journey is on its way.</p>
                    <button
                        onClick={() => { setCheckoutStep(0); navigate('/products'); }}
                        className="w-full py-4 rounded-xl border border-glass bg-[rgba(255,255,255,0.05)] text-text-primary hover:bg-[rgba(255,255,255,0.1)] transition-colors font-bold"
                    >
                        Continue Shopping
                    </button>
                </motion.div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex flex-col items-center">
                    <div className="w-32 h-32 bg-[rgba(255,255,255,0.02)] rounded-full border-2 border-dashed border-glass flex items-center justify-center mb-6 text-accent-pink/50 text-4xl animate-[bounce_3s_infinite]">
                        🛒
                    </div>
                    <h2 className="text-3xl font-bold text-text-primary mb-2">Your Cart is Empty</h2>
                    <p className="text-text-muted mb-8 max-w-md">Discover AI-recommended products specifically formulated for your unique skin profile.</p>
                    <button onClick={() => navigate('/products')} className="px-8 py-3.5 rounded-full bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold tracking-wide shadow-[0_4px_20px_rgba(255,107,157,0.4)] transition-transform hover:scale-105">
                        Start Shopping
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 md:px-8 max-w-[1200px] mx-auto">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-primary mb-10 text-center md:text-left">Shopping Cart</h1>

            {checkoutStep === 1 && (
                <div className="w-full flex items-center justify-center mb-10">
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-accent-cyan text-bg-primary flex flex-shrink-0 items-center justify-center font-bold">1</div>
                        <div className="h-1 w-16 bg-gradient-to-r from-accent-cyan to-[rgba(255,255,255,0.1)] rounded-full"></div>
                        <div className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.1)] text-text-primary flex flex-shrink-0 items-center justify-center font-bold border border-glass">2</div>
                    </div>
                </div>
            )}

            <div className="flex flex-col lg:flex-row gap-10">

                {/* Left Column */}
                <div className="flex-1 w-full">
                    {checkoutStep === 0 ? (
                        <div className="flex flex-col gap-4">
                            <AnimatePresence>
                                {items.map(item => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9, x: -100 }}
                                        className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[20px] p-4 flex items-center gap-4 relative overflow-hidden group"
                                    >
                                        <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-[rgba(255,255,255,0.05)] flex-shrink-0 overflow-hidden">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <h3 className="text-text-primary font-bold md:text-lg">{item.name}</h3>
                                                <div className="flex gap-2 mt-1 hidden md:flex">
                                                    {item.conditions.map(c => <span key={c} className="text-[9px] px-2 py-0.5 rounded bg-[rgba(255,255,255,0.05)] text-text-muted">{c}</span>)}
                                                </div>
                                            </div>
                                            <div className="text-accent-gold font-bold mt-2">₹{item.price}</div>
                                        </div>
                                        <div className="flex items-center gap-3 bg-[rgba(255,255,255,0.05)] rounded-full border border-[rgba(255,255,255,0.1)] px-3 py-1.5">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-text-muted hover:text-text-primary"><FaMinus size={10} /></button>
                                            <span className="text-text-primary text-sm font-medium w-4 text-center">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-text-muted hover:text-text-primary"><FaPlus size={10} /></button>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="ml-2 w-10 h-10 rounded-full flex items-center justify-center text-text-muted hover:text-accent-pink hover:bg-accent-pink/10 transition-colors"
                                        >
                                            <FaTrash />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    ) : (
                        // Delivery Details Form
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[30px] p-8 max-w-2xl mx-auto">
                            <h2 className="text-2xl font-bold text-text-primary mb-6 border-b border-glass pb-4">Delivery Details</h2>
                            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); handlePlaceOrder(); }}>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="First Name" required className="w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent-cyan" />
                                    <input type="text" placeholder="Last Name" required className="w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent-cyan" />
                                </div>
                                <input type="text" placeholder="Phone Number" required className="w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent-cyan" />
                                <input type="text" placeholder="Address Line 1" required className="w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent-cyan" />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="City" required className="w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent-cyan" />
                                    <input type="text" placeholder="Pincode" required className="w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent-cyan" />
                                </div>

                                <h3 className="text-lg font-bold text-text-primary mt-6 mb-2">Payment Method</h3>
                                <div className="flex items-center gap-3 p-4 border border-accent-cyan rounded-xl bg-[rgba(0,212,255,0.05)]">
                                    <input type="radio" checked readOnly className="accent-cyan" />
                                    <span className="text-text-primary font-medium">Cash on Delivery</span>
                                    <span className="text-xs text-text-muted ml-auto">(Demo limitation)</span>
                                </div>

                                <div className="flex gap-4 mt-6">
                                    <button type="button" onClick={() => setCheckoutStep(0)} className="w-full py-3.5 rounded-xl border border-[rgba(255,255,255,0.1)] text-text-primary hover:bg-[rgba(255,255,255,0.05)] transition-colors">Back to Cart</button>
                                    <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold tracking-wide shadow-[0_4px_20px_rgba(255,107,157,0.4)]">Place Order</button>
                                </div>
                            </form>
                        </motion.div>
                    )}
                </div>

                {/* Right Column: Order Summary */}
                <div className="w-full lg:w-[400px]">
                    <div className="sticky top-32 bg-[rgba(13,13,26,0.6)] backdrop-blur-2xl border border-glass rounded-[30px] p-6 shadow-xl">
                        <h3 className="text-xl font-bold text-text-primary mb-6">Order Summary</h3>

                        <div className="flex flex-col gap-4 mb-6 border-b border-[rgba(255,255,255,0.05)] pb-6 relative">
                            <div className="flex justify-between text-text-muted">
                                <span>Subtotal ({items.length} items)</span>
                                <span className="text-text-primary">₹{totalPrice}</span>
                            </div>
                            <div className="flex justify-between text-text-muted">
                                <span>Shipping</span>
                                <span className="text-text-primary">{shipping === 0 ? <span className="text-green-400">Free</span> : `₹${shipping}`}</span>
                            </div>
                            {shipping > 0 && (
                                <div className="text-[10px] text-accent-pink text-right bg-accent-pink/10 p-1.5 rounded pr-2">
                                    Add ₹{1000 - totalPrice} more for free shipping!
                                </div>
                            )}
                        </div>

                        <div className="flex justify-between items-end mb-8">
                            <span className="text-lg text-text-primary font-bold">Total</span>
                            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-cyan">₹{finalTotal}</span>
                        </div>

                        {checkoutStep === 0 && (
                            <button
                                onClick={() => setCheckoutStep(1)}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold text-lg shadow-[0_4px_20px_rgba(255,107,157,0.4)] hover:-translate-y-1 transition-transform"
                            >
                                Proceed to Checkout
                            </button>
                        )}

                        <div className="mt-8 flex items-center justify-between text-[10px] text-text-muted">
                            <div className="flex flex-col items-center gap-1.5">
                                <FaLock className="text-lg text-text-primary/50" />
                                Secure Pay
                            </div>
                            <div className="flex flex-col items-center gap-1.5">
                                <FaTruck className="text-lg text-text-primary/50" />
                                Free Ship
                            </div>
                            <div className="flex flex-col items-center gap-1.5">
                                <FaUndo className="text-lg text-text-primary/50" />
                                Easy Returns
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
