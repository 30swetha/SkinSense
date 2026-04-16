import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaSpinner, FaCheck } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Orbs from '../components/Orbs';

const ErrorMsg = ({ msg }) => (
    <AnimatePresence>
        {msg && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-accent-pink text-xs mt-1 ml-1">
                {msg}
            </motion.div>
        )}
    </AnimatePresence>
);

export default function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [strength, setStrength] = useState(0);
    const { register } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // Password strength logic
        let score = 0;
        const p = formData.password;
        if (p.length > 0) score++;
        if (p.length >= 8) score++;
        if (/[A-Z]/.test(p) && /[0-9]/.test(p)) score++;
        setStrength(score);
    }, [formData.password]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
        if (errors[e.target.id]) setErrors({ ...errors, [e.target.id]: null });
    };

    const validate = () => {
        const newErrs = {};
        if (!formData.name) newErrs.name = 'Name is required';
        if (!formData.email) newErrs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrs.email = 'Email is invalid';
        if (!formData.password) newErrs.password = 'Password is required';
        else if (formData.password.length < 8) newErrs.password = 'Must be at least 8 characters';
        if (formData.password !== formData.confirm) newErrs.confirm = 'Passwords must match';
        setErrors(newErrs);
        return Object.keys(newErrs).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            register(formData.name, formData.email, formData.password);
            toast.success('Account created successfully!', { icon: '✨' });
            navigate('/analysis');
        } catch (err) {
            toast.error('Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-12 overflow-hidden">
            <Orbs />

            <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                className="relative z-10 w-full max-w-[440px] bg-[rgba(13,13,26,0.6)] backdrop-blur-2xl rounded-3xl p-8 border border-glass shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            >
                <div className="flex flex-col items-center mb-8">
                    <h1 className="text-3xl font-serif font-bold text-text-primary mb-2">Create Account</h1>
                    <p className="text-text-muted text-sm">Start your AI skin journey today</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="relative">
                        <input
                            type="text" id="name" value={formData.name} onChange={handleChange}
                            className={`peer w-full bg-[rgba(255,255,255,0.05)] border ${errors.name ? 'border-accent-pink' : 'border-[rgba(255,255,255,0.1)]'} rounded-xl px-4 pt-6 pb-2 text-text-primary text-base focus:outline-none focus:border-accent-cyan transition-colors`}
                            placeholder=" "
                        />
                        <label htmlFor="name" className="absolute left-4 top-4 text-text-muted text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-accent-cyan" style={formData.name ? { top: '6px', fontSize: '12px' } : {}}>Full Name</label>
                        <ErrorMsg msg={errors.name} />
                    </div>

                    <div className="relative">
                        <input
                            type="email" id="email" value={formData.email} onChange={handleChange}
                            className={`peer w-full bg-[rgba(255,255,255,0.05)] border ${errors.email ? 'border-accent-pink' : 'border-[rgba(255,255,255,0.1)]'} rounded-xl px-4 pt-6 pb-2 text-text-primary text-base focus:outline-none focus:border-accent-cyan transition-colors`}
                            placeholder=" "
                        />
                        <label htmlFor="email" className="absolute left-4 top-4 text-text-muted text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-accent-cyan" style={formData.email ? { top: '6px', fontSize: '12px' } : {}}>Email Address</label>
                        <ErrorMsg msg={errors.email} />
                    </div>

                    <div className="flex flex-col gap-1">
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'} id="password" value={formData.password} onChange={handleChange}
                                className={`peer w-full bg-[rgba(255,255,255,0.05)] border ${errors.password ? 'border-accent-pink' : 'border-[rgba(255,255,255,0.1)]'} rounded-xl px-4 pt-6 pb-2 pr-12 text-text-primary text-base focus:outline-none focus:border-accent-cyan transition-colors`}
                                placeholder=" "
                            />
                            <label htmlFor="password" className="absolute left-4 top-4 text-text-muted text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-accent-cyan" style={formData.password ? { top: '6px', fontSize: '12px' } : {}}>Password</label>
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-4 text-text-muted hover:text-text-primary transition-colors">
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                            <ErrorMsg msg={errors.password} />
                        </div>

                        {formData.password && (
                            <div className="flex flex-col gap-1 mt-1 px-1">
                                <div className="flex h-1 rounded-full overflow-hidden bg-[rgba(255,255,255,0.1)]">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(strength / 3) * 100}%` }}
                                        className={`h-full ${strength === 1 ? 'bg-red-500' : strength === 2 ? 'bg-accent-gold' : 'bg-green-500'}`}
                                    />
                                </div>
                                <span className="text-[10px] text-text-muted text-right">
                                    {strength === 1 ? 'Weak' : strength === 2 ? 'Medium' : strength === 3 ? 'Strong' : ''}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'} id="confirm" value={formData.confirm} onChange={handleChange}
                            className={`peer w-full bg-[rgba(255,255,255,0.05)] border ${errors.confirm ? 'border-accent-pink' : 'border-[rgba(255,255,255,0.1)]'} rounded-xl px-4 pt-6 pb-2 pr-12 text-text-primary text-base focus:outline-none focus:border-accent-cyan transition-colors`}
                            placeholder=" "
                        />
                        <label htmlFor="confirm" className="absolute left-4 top-4 text-text-muted text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-accent-cyan" style={formData.confirm ? { top: '6px', fontSize: '12px' } : {}}>Confirm Password</label>
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-4 text-text-muted hover:text-text-primary transition-colors">
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                        <ErrorMsg msg={errors.confirm} />
                    </div>

                    <div className="flex items-start gap-3 mt-2">
                        <div className="relative flex items-center justify-center w-5 h-5 rounded border border-glass bg-[rgba(255,255,255,0.05)] mt-0.5 cursor-pointer overflow-hidden">
                            <input type="checkbox" className="absolute opacity-0 cursor-pointer w-full h-full z-20 peer" required />
                            <div className="absolute inset-0 bg-gradient-to-br from-accent-pink to-accent-cyan opacity-0 peer-checked:opacity-100 transition-opacity z-10 flex items-center justify-center">
                                <FaCheck className="text-text-primary text-[10px]" />
                            </div>
                        </div>
                        <label className="text-xs text-text-muted leading-relaxed">
                            I agree to the <a href="#" className="text-accent-cyan hover:underline">Terms of Service</a> & <a href="#" className="text-accent-cyan hover:underline">Privacy Policy</a>
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-4 py-3.5 rounded-xl bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold tracking-wide shadow-[0_4px_20px_rgba(255,107,157,0.4)] disabled:opacity-70 flex justify-center items-center h-[52px]"
                    >
                        {loading ? <FaSpinner className="animate-spin text-xl" /> : "Create Account"}
                    </button>
                </form>

                <p className="mt-8 text-center text-text-muted text-sm border-t border-glass pt-6">
                    Already have an account? <Link to="/login" className="text-accent-pink font-medium hover:underline">Log in</Link>
                </p>
            </motion.div>
        </div>
    );
}
