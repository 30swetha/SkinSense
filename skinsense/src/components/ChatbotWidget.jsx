import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCommentAlt, FaTimes, FaMinus, FaPaperPlane, FaMagic as FaSparkles } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function ChatbotWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputVal, setInputVal] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [suggestions, setSuggestions] = useState([
        "Tell me about my skin",
        "Product recommendations",
        "How does analysis work?"
    ]);
    const messagesEndRef = useRef(null);
    const { user } = useAuth();

    useEffect(() => {
        // Add welcome message if empty
        if (messages.length === 0) {
            setMessages([
                {
                    id: 1,
                    sender: 'ai',
                    text: "Hi! I'm Skinwise AI ✨ I can help you with skincare advice, product recommendations, and understanding your skin analysis results. What would you like to know?",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
            ]);
        }
    }, [messages]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleSend = async (text) => {
        const msgText = text || inputVal;
        if (!msgText.trim()) return;

        setMessages(prev => [
            ...prev,
            {
                id: Date.now(),
                sender: 'user',
                text: msgText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ]);
        setInputVal('');
        setIsTyping(true);
        setSuggestions([]);

        try {
            // Mock skin scores from user's current context
            const passportKey = user ? `beauty_passport_${user.email}` : 'beauty_passport';
            const passportData = JSON.parse(localStorage.getItem(passportKey) || '[]');
            const latestScan = passportData[passportData.length - 1];

            const payload = {
                message: msgText,
                user_context: {
                    skin_scores: latestScan || {},
                    products_used: []
                }
            };

            const response = await fetch('http://localhost:8000/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error('Network response was not ok');
            
            const data = await response.json();

            setMessages(prev => [
                ...prev,
                {
                    id: Date.now() + 1,
                    sender: 'ai',
                    text: data.reply || "Sorry, I couldn't process that.",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
            ]);
            setSuggestions(data.suggestions || ["What products are good for acne?", "Show my progress"]);

        } catch (error) {
            console.error("Chatbot fetch error:", error);
            setMessages(prev => [
                ...prev,
                {
                    id: Date.now() + 2,
                    sender: 'ai',
                    text: `Connection failed: Make sure the FastAPI backend is running! (${error.message})`,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
            ]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        className="fixed bottom-6 right-6 z-[1000] w-[60px] h-[60px] rounded-full bg-gradient-to-r from-accent-pink to-accent-cyan flex items-center justify-center text-text-primary shadow-[0_0_30px_rgba(255,107,157,0.5)] animate-[pulse_2s_ease-in-out_infinite]"
                        onClick={() => setIsOpen(true)}
                    >
                        <FaCommentAlt size={24} />
                        <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-red-500 border border-bg-primary" />
                    </motion.button>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 50, transition: { duration: 0.2 } }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed bottom-6 right-6 md:right-10 z-[1000] w-full max-w-[380px] h-[80vh] max-h-[620px] rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-glass"
                        style={{
                            background: 'rgba(13,13,26,0.85)',
                            backdropFilter: 'blur(24px)'
                        }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-glass bg-[rgba(255,255,255,0.02)]">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-pink to-accent-cyan flex items-center justify-center text-text-primary shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                                    <FaSparkles size={16} />
                                </div>
                                <div>
                                    <h3 className="text-text-primary font-medium text-lg">Skinwise AI</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-green-400"></span>
                                        <span className="text-text-muted text-xs">Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="p-2 rounded-full text-gray-300 hover:bg-glass hover:text-white transition-all cursor-pointer">
                                    <FaMinus size={14} />
                                </button>
                                <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="p-2 rounded-full text-gray-300 hover:bg-glass hover:text-white transition-all cursor-pointer">
                                    <FaTimes size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                            {messages.map(msg => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                                >
                                    <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                        {msg.sender === 'ai' && (
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-accent-pink to-accent-cyan flex-shrink-0 flex items-center justify-center text-text-primary text-[10px]">
                                                <FaSparkles />
                                            </div>
                                        )}
                                        <div
                                            className={`px-4 py-3 rounded-2xl text-sm ${msg.sender === 'user'
                                                ? 'bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary rounded-br-sm'
                                                : 'bg-[rgba(255,255,255,0.05)] text-gray-200 border border-glass rounded-bl-sm'
                                                }`}
                                        >
                                            {msg.text}
                                        </div>
                                    </div>
                                    <span className="text-[10px] text-text-muted mt-1 px-8">{msg.timestamp}</span>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex items-end gap-2 text-text-muted text-sm">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-accent-pink to-accent-cyan flex-shrink-0 flex items-center justify-center text-text-primary text-[10px]">
                                        <FaSparkles />
                                    </div>
                                    <div className="bg-[rgba(255,255,255,0.05)] border border-glass rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                                        <div className="w-1.5 h-1.5 bg-accent-cyan rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <div className="w-1.5 h-1.5 bg-accent-pink rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-1.5 h-1.5 bg-accent-cyan rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggestions */}
                        {suggestions.length > 0 && !isTyping && (
                            <div className="p-3 pl-4 flex flex-wrap gap-2">
                                {suggestions.map((s, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleSend(s)}
                                        className="text-xs px-3 py-1.5 rounded-full border border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10 transition-colors"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input Row */}
                        <div className="p-4 pt-2 border-t border-glass bg-[rgba(255,255,255,0.01)]">
                            <form
                                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                                className="flex items-center gap-2"
                            >
                                <input
                                    type="text"
                                    value={inputVal}
                                    onChange={(e) => setInputVal(e.target.value)}
                                    placeholder="Ask Skinwise..."
                                    className="flex-1 bg-[rgba(255,255,255,0.05)] border border-glass rounded-full px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-accent-cyan transition-colors"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputVal.trim()}
                                    className="w-10 h-10 flex-shrink-0 rounded-full bg-gradient-to-r from-accent-pink to-accent-cyan flex items-center justify-center text-text-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <FaPaperPlane className="ml-[-2px] mt-[2px]" />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
