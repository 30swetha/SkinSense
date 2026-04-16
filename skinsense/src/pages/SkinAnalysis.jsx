import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUpload, FaCamera, FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { productData } from '../utils/productData';
import ProductCard from '../components/ProductCard';

export default function SkinAnalysis() {
    const [mode, setMode] = useState('upload'); // 'upload' | 'camera'
    const [image, setImage] = useState(null);
    const [isAnalysing, setIsAnalysing] = useState(false);
    const [results, setResults] = useState(null);
    const [stream, setStream] = useState(null);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const fileInputRef = useRef(null);
    const { user } = useAuth();
    const navigate = useNavigate();

    // Force login
    useEffect(() => {
        if (!user) {
            toast.error('Please login to continue to analysis');
            navigate('/login');
        }
    }, [user, navigate]);

    // Handle Camera
    useEffect(() => {
        if (!user) return; // Wait for redirect
        if (mode === 'camera') {
            startCamera();
        } else {
            stopCamera();
        }
        return () => stopCamera();
    }, [mode, user]);

    const startCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            setStream(mediaStream);
            if (videoRef.current) videoRef.current.srcObject = mediaStream;
        } catch (err) {
            toast.error("Camera access denied");
            setMode('upload');
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const captureImage = () => {
        if (videoRef.current && canvasRef.current) {
            const context = canvasRef.current.getContext('2d');
            canvasRef.current.width = videoRef.current.videoWidth;
            canvasRef.current.height = videoRef.current.videoHeight;
            context.drawImage(videoRef.current, 0, 0);
            const dataUrl = canvasRef.current.toDataURL('image/jpeg');
            setImage(dataUrl);
            stopCamera();
        }
    };

    // Handle Upload
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error("File too large (Max 5MB)");
                return;
            }
            const reader = new FileReader();
            reader.onload = (e) => setImage(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => setImage(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    // Analyse
    const runAnalysis = async () => {
        if (!image) return;
        setIsAnalysing(true);
        setResults(null);

        try {
            // Convert Base64 Data URL to Blob
            const response = await fetch(image);
            const blob = await response.blob();
            
            const formData = new FormData();
            formData.append('file', blob, 'scan.jpg');
            // Provide user_id if available, fallback to demo_user
            formData.append('user_id', user?.id || 'demo_user');

            // Send actual image to FastAPI backend
            const apiRes = await fetch('http://localhost:8000/api/analyse', {
                method: 'POST',
                body: formData,
            });

            if (!apiRes.ok) {
                const errorData = await apiRes.json();
                throw new Error(errorData.detail || 'Failed to analyze image from backend');
            }

            const data = await apiRes.json();
            // Expected data format fits perfectly into results state:
            // { dark_circles, acne, hyperpigmentation, overall_health_score, dominant_condition, recommendations }
            setResults(data);
            
        } catch (error) {
            console.error("API Analysis Error:", error);
            toast.error(error.message || "Could not connect to the Skinwise AI.");
        } finally {
            setIsAnalysing(false);
        }
    };

    const saveToPassport = () => {
        if (!user) {
            toast.error('Please login to save results');
            navigate('/login');
            return;
        }
        const passportKey = user ? `beauty_passport_${user.email}` : 'beauty_passport';
        const passportData = JSON.parse(localStorage.getItem(passportKey) || '[]');
        passportData.push({
            date: new Date().toISOString(),
            ...results
        });
        localStorage.setItem(passportKey, JSON.stringify(passportData));
        toast.success('Saved to your Beauty Passport ✓', { icon: '✨' });
        navigate('/dashboard');
    };

    // Recommended Products based on highest conditions
    const getRecommendedProducts = () => {
        if (!results) return [];
        let dominant = 'Acne';
        if (results.dark_circles > results.acne && results.dark_circles > results.hyperpigmentation) dominant = 'Dark Circles';
        if (results.hyperpigmentation > results.acne && results.hyperpigmentation > results.dark_circles) dominant = 'Hyperpigmentation';

        return productData.filter(p => p.conditions.includes(dominant)).slice(0, 3);
    };

    const CircularProgress = ({ score, color, label }) => {
        const radius = 40;
        const circumference = 2 * Math.PI * radius;
        const strokeDashoffset = circumference - (score / 100) * circumference;

        return (
            <div className="flex flex-col items-center">
                <div className="relative w-24 h-24 flex items-center justify-center mb-2">
                    <svg className="transform -rotate-90 w-24 h-24">
                        <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-glass" />
                        <motion.circle
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent"
                            strokeDasharray={circumference}
                            className={color}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute text-xl font-bold text-text-primary">{score}%</div>
                </div>
                <span className="text-text-muted text-sm font-medium">{label}</span>
            </div>
        );
    };

    if (!user) return null;

    return (
        <div className="min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">

            {/* Left Panel: Capture */}
            <div className={`w-full ${results ? 'lg:w-[45%]' : 'lg:w-full max-w-2xl mx-auto'} transition-all duration-700 ease-in-out`}>
                <div className="bg-[rgba(255,255,255,0.02)] backdrop-blur-xl border border-glass rounded-[30px] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                    <h1 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-accent-pink to-accent-cyan">
                        Scan Your Skin
                    </h1>

                    {/* Tabs */}
                    {!isAnalysing && !results && (
                        <div className="flex bg-[rgba(0,0,0,0.2)] rounded-full p-1 mb-8 max-w-xs mx-auto">
                            <button
                                className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${mode === 'upload' ? 'bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary shadow-lg' : 'text-text-muted hover:text-text-primary'}`}
                                onClick={() => setMode('upload')}
                            >
                                Upload Photo
                            </button>
                            <button
                                className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${mode === 'camera' ? 'bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary shadow-lg' : 'text-text-muted hover:text-text-primary'}`}
                                onClick={() => setMode('camera')}
                            >
                                Live Camera
                            </button>
                        </div>
                    )}

                    {/* Analysis View */}
                    <AnimatePresence mode="wait">
                        {isAnalysing ? (
                            <motion.div
                                key="analysing"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center py-12"
                            >
                                {/* Circular scanner animation */}
                                <div className="relative w-40 h-40 mb-8">
                                    <div className="absolute inset-0 rounded-full border-4 border-glass"></div>
                                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-accent-cyan animate-spin"></div>
                                    <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-accent-pink animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                                    <img src={image} className="absolute inset-4 rounded-full object-cover w-32 h-32 opacity-50" alt="Scanning" />

                                    {/* Scan line sweeping */}
                                    <div className="absolute top-4 bottom-4 left-4 right-4 overflow-hidden rounded-full">
                                        <div className="w-full h-1 bg-accent-cyan shadow-[0_0_15px_#00d4ff] animate-[sweep_2s_ease-in-out_infinite]"></div>
                                    </div>
                                </div>

                                <div className="space-y-4 w-full max-w-xs mx-auto">
                                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="flex items-center gap-3 text-text-primary">
                                        <FaCheckCircle className="text-green-400" /> Face detected
                                    </motion.div>
                                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5 }} className="flex items-center gap-3 text-text-primary">
                                        <FaCheckCircle className="text-green-400" /> Preprocessing image
                                    </motion.div>
                                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.5 }} className="flex items-center gap-3 text-accent-cyan animate-pulse">
                                        <FaSpinner className="animate-spin" /> Detecting skin conditions...
                                    </motion.div>
                                </div>
                            </motion.div>
                        ) : results ? (
                            <motion.div
                                key="done"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="flex flex-col items-center py-6"
                            >
                                <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-gradient-to-r from-accent-pink to-accent-cyan">
                                    <img src={image} className="w-full h-full object-cover" alt="Analysed" />
                                </div>
                                <h3 className="text-xl font-bold text-text-primary mb-2">Analysis Complete</h3>
                                <button
                                    onClick={() => { setResults(null); setImage(null); }}
                                    className="text-text-muted text-sm hover:text-text-primary transition-colors"
                                >
                                    Scan another photo
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="input"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                className="w-full"
                            >
                                {mode === 'upload' ? (
                                    <div
                                        className="border-2 border-dashed border-[#7d2645] bg-white/20 hover:bg-white/30 rounded-3xl h-[340px] flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300 cursor-pointer shadow-[0_8px_30px_rgba(125,38,69,0.1)] group"
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={handleDrop}
                                        onClick={() => !image && fileInputRef.current?.click()}
                                    >
                                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/jpeg, image/png" />

                                        {image ? (
                                            <>
                                                <img src={image} className="absolute inset-0 w-full h-full object-cover" alt="Preview" />
                                                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-end justify-between">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); setImage(null); }}
                                                        className="bg-red-500/80 text-text-primary px-3 py-1 rounded-full text-xs hover:bg-red-500 transition-colors"
                                                    >
                                                        Remove
                                                    </button>
                                                    <span className="text-text-primary text-xs">Ready to analyse</span>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="text-center p-6 pointer-events-none">
                                                <div className="w-16 h-16 rounded-full bg-white/40 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                                                    <FaUpload className="text-2xl text-[#b83464] group-hover:-translate-y-1 transition-transform duration-300" />
                                                </div>
                                                <p className="text-[#7d2645] font-bold mb-2 text-lg">Click to upload or drag and drop</p>
                                                <p className="text-[#a14a68] font-medium text-sm">JPG, PNG • Max 5MB</p>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="relative h-[340px] rounded-3xl overflow-hidden bg-white/20 flex items-center justify-center border-2 border-[#7d2645] shadow-[0_8px_30px_rgba(125,38,69,0.1)] group">
                                        {image ? (
                                            <img src={image} className="w-full h-full object-cover" alt="Captured" />
                                        ) : (
                                            <>
                                                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
                                                {/* Face Overlay SVG */}
                                                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                                                    <svg width="200" height="250" viewBox="0 0 200 250" className="opacity-60 drop-shadow-[0_0_10px_#00d4ff]">
                                                        <ellipse cx="100" cy="125" rx="80" ry="110" fill="none" stroke="#00d4ff" strokeWidth="2" strokeDasharray="10 10" />
                                                        <path d="M 40 50 L 20 50 L 20 70 M 160 50 L 180 50 L 180 70 M 40 200 L 20 200 L 20 180 M 160 200 L 180 200 L 180 180" fill="none" stroke="#00d4ff" strokeWidth="4" />
                                                    </svg>
                                                </div>
                                                <div className="absolute bottom-6 text-center w-full text-text-primary/80 text-sm font-medium drop-shadow-md">
                                                    Align your face within the frame
                                                </div>
                                            </>
                                        )}
                                        <canvas ref={canvasRef} className="hidden"></canvas>
                                    </div>
                                )}

                                {/* Main Action Button */}
                                <div className="mt-8">
                                    {image ? (
                                        <button
                                            onClick={runAnalysis}
                                            className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold text-lg shadow-[0_4px_20px_rgba(255,107,157,0.4)] hover:shadow-[0_4px_30px_rgba(255,107,157,0.6)] transition-all transform hover:-translate-y-1"
                                        >
                                            Analyse Now ✨
                                        </button>
                                    ) : mode === 'camera' ? (
                                        <button
                                            onClick={captureImage}
                                            className="w-full py-4 rounded-xl bg-white text-black font-bold text-lg shadow-[0_4px_20px_rgba(255,255,255,0.2)] hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                                        >
                                            <FaCamera /> Capture Photo
                                        </button>
                                    ) : null}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Right Panel: Results (Sliding in) */}
            <AnimatePresence>
                {results && (
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, type: 'spring', damping: 25 }}
                        className="w-full lg:w-[55%] flex flex-col gap-6"
                    >
                        {/* Overall Score Card */}
                        <div className="bg-[rgba(255,255,255,0.02)] backdrop-blur-xl border border-glass rounded-[30px] p-8 relative overflow-hidden flex flex-col items-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/10 to-transparent pointer-events-none" />
                            <h2 className="text-2xl font-bold text-text-primary mb-2">Overall Health Score</h2>
                            <p className="text-text-muted text-sm mb-6 text-center">Based on 3 key clinical parameters</p>

                            <div className="relative w-48 h-48 mb-4">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="96" cy="96" r="80" stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="none" />
                                    <motion.circle
                                        initial={{ strokeDashoffset: 502 }}
                                        animate={{ strokeDashoffset: 502 - (results.overall_health_score / 100) * 502 }}
                                        transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                                        cx="96" cy="96" r="80" stroke="url(#scoreGradient)" strokeWidth="12" fill="none" strokeDasharray="502" strokeLinecap="round"
                                    />
                                    <defs>
                                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#ff6b9d" />
                                            <stop offset="100%" stopColor="#00d4ff" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-cyan tracking-tighter">
                                        {results.overall_health_score}
                                    </span>
                                    <span className="text-text-muted font-medium mt-1">/ 100</span>
                                </div>
                            </div>
                        </div>

                        {/* Condition Scores Grid */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-2xl p-4 flex flex-col items-center text-center">
                                <CircularProgress score={results.acne} color="text-accent-pink" label="Acne" />
                                <span className={`mt-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${results.acne > 60 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                    {results.acne > 60 ? 'Severe' : results.acne > 30 ? 'Moderate' : 'Mild'}
                                </span>
                                <p className="text-[10px] text-text-muted mt-2">Pores & Breakouts</p>
                            </div>
                            <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-2xl p-4 flex flex-col items-center text-center">
                                <CircularProgress score={results.dark_circles} color="text-purple-400" label="Dark Circles" />
                                <span className={`mt-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${results.dark_circles > 60 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                    {results.dark_circles > 60 ? 'Severe' : results.dark_circles > 30 ? 'Moderate' : 'Mild'}
                                </span>
                                <p className="text-[10px] text-text-muted mt-2">Under-eye Pigmentation</p>
                            </div>
                            <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-2xl p-4 flex flex-col items-center text-center">
                                <CircularProgress score={results.hyperpigmentation} color="text-accent-cyan" label="Spots" />
                                <span className={`mt-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${results.hyperpigmentation > 60 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                    {results.hyperpigmentation > 60 ? 'Severe' : results.hyperpigmentation > 30 ? 'Moderate' : 'Mild'}
                                </span>
                                <p className="text-[10px] text-text-muted mt-2">Tone Evenness</p>
                            </div>
                        </div>

                        {/* Recommended Products */}
                        <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-2xl p-6">
                            <h3 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
                                Products For You <span className="text-accent-gold text-sm">✦</span>
                            </h3>
                            <div className="flex gap-4 overflow-x-auto pb-4 snap-x custom-scrollbar">
                                {getRecommendedProducts().map(product => (
                                    <div key={product.id} className="min-w-[200px] w-[200px] snap-start flex-shrink-0">
                                        <ProductCard product={product} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={saveToPassport}
                            style={{ animation: 'float-up-down 3s ease-in-out infinite' }}
                            className="w-full py-4 mt-4 rounded-2xl bg-gradient-to-r from-[#e44d71] to-[#b83464] text-white font-extrabold tracking-wide text-lg shadow-[0_8px_30px_rgba(184,52,100,0.4)] hover:shadow-[0_8px_40px_rgba(184,52,100,0.6)] hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            SAVE TO BEAUTY PASSPORT
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes sweep {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(100%); }
          100% { transform: translateY(-100%); }
        }
        .custom-scrollbar::-webkit-scrollbar { height: 4px; }
      `}} />
        </div>
    );
}
