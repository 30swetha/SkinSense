import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaGoogle, FaSpinner } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Orbs from '../components/Orbs';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const { login } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        const newErrs = {};
        if (!email) newErrs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(email)) newErrs.email = 'Email is invalid';
        if (!password) newErrs.password = 'Password is required';
        setErrors(newErrs);
        return Object.keys(newErrs).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            // Simulate network request
            await new Promise(resolve => setTimeout(resolve, 1500));
            const { isNew } = login(email, password);
            if (isNew) {
                toast.success('Welcome to Skinwise', { icon: '👋' });
            } else {
                toast.success('Welcome back');
            }
            navigate('/dashboard');
        } catch (err) {
            toast.error('Login failed');
        } finally {
            setLoading(false);
        }
    };

    const ErrorMsg = ({ msg }) => (
        <AnimatePresence>
            {msg && (
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-accent-pink text-xs mt-1 ml-1"
                >
                    {msg}
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden pt-16">
            <Orbs />

            <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                className="relative z-10 w-full max-w-[440px] bg-[rgba(13,13,26,0.6)] backdrop-blur-2xl rounded-3xl p-8 border border-glass shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            >
                <div className="flex flex-col items-center mb-8">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-2 h-2 rounded-full bg-accent-pink animate-pulse" />
                        <span className="text-2xl font-bold text-text-primary tracking-wide">
                            Skin<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-cyan">Sense</span>
                        </span>
                    </div>

                    <h1 className="text-2xl font-serif font-bold text-text-primary mb-2 text-center">Sign In or Create Account</h1>
                    <p className="text-text-muted text-sm">Log in or sign up automatically</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="relative">
                        <input
                            type="text"
                            id="email"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors({ ...errors, email: null }) }}
                            className="peer w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 pt-6 pb-2 text-text-primary text-base focus:outline-none focus:border-accent-cyan transition-colors"
                            placeholder=" "
                        />
                        <label
                            htmlFor="email"
                            className="absolute left-4 top-4 text-text-muted text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-accent-cyan"
                            style={email ? { top: '6px', fontSize: '12px' } : {}}
                        >
                            Email Address
                        </label>
                        <ErrorMsg msg={errors.email} />
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors({ ...errors, password: null }) }}
                            className="peer w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl pl-4 pr-12 pt-6 pb-2 text-text-primary text-base focus:outline-none focus:border-accent-cyan transition-colors"
                            placeholder=" "
                        />
                        <label
                            htmlFor="password"
                            className="absolute left-4 top-4 text-text-muted text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-accent-cyan"
                            style={password ? { top: '6px', fontSize: '12px' } : {}}
                        >
                            Password
                        </label>
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-4 text-text-muted hover:text-text-primary transition-colors"
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                        <ErrorMsg msg={errors.password} />
                    </div>

                    <div className="flex justify-end">
                        <Link to="#" className="text-accent-pink text-xs font-medium hover:underline">
                            Forgot Password?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold tracking-wide shadow-[0_4px_20px_rgba(255,107,157,0.4)] disabled:opacity-70 flex justify-center items-center"
                    >
                        {loading ? <FaSpinner className="animate-spin text-xl" /> : "Continue"}
                    </button>
                </form>

                <div className="mt-8 relative flex items-center justify-center">
                    <div className="w-full h-px bg-[rgba(255,255,255,0.1)] absolute"></div>
                    <span className="bg-[rgba(13,13,26,1)] px-4 text-text-muted text-xs relative z-10">or continue with</span>
                </div>

                <button className="w-full mt-6 py-3 rounded-xl border border-[rgba(255,255,255,0.15)] bg-glass text-text-primary font-medium flex items-center justify-center gap-3 hover:bg-[rgba(255,255,255,0.08)] transition-colors">
                    <FaGoogle className="text-lg" /> Google
                </button>


            </motion.div>
        </div>
    );
}
