import { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSun, FaMoon, FaLightbulb, FaCheck, FaArrowRight, FaDna, FaFirstOrderAlt } from 'react-icons/fa';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function CarePlan() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [latestScan, setLatestScan] = useState(null);
    const [plan, setPlan] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [loadingText, setLoadingText] = useState('Analysing your skin data...');
    const [activeWeek, setActiveWeek] = useState(1);
    const [updateTrigger, setUpdateTrigger] = useState(0);

    useEffect(() => {
        const passportKey = user ? `beauty_passport_${user.email}` : 'beauty_passport';
        const passportData = JSON.parse(localStorage.getItem(passportKey) || '[]');
        if (passportData.length > 0) {
            setLatestScan(passportData[passportData.length - 1]);
        } else {
            setLatestScan(null);
        }
        const planKey = user ? `skinsense_care_plan_${user.email}` : 'skinsense_care_plan';
        const savedPlan = localStorage.getItem(planKey);
        if (savedPlan) {
            setPlan(JSON.parse(savedPlan));
        } else {
            setPlan(null);
        }
    }, [user]);

    const generatePlan = async () => {
        if (!latestScan) return;
        setIsGenerating(true);

        // Simulate Loading messages
        setTimeout(() => setLoadingText('Consulting dermatology guidelines...'), 1500);
        setTimeout(() => setLoadingText('Crafting your routine...'), 3000);

        try {
            const passportKey = user ? `beauty_passport_${user.email}` : 'beauty_passport';
            const response = await axios.post('http://localhost:8000/api/care-plan', {
                user_name: user?.name || 'User',
                skin_scores: latestScan,
                previous_scans: JSON.parse(localStorage.getItem(passportKey) || '[]'),
                products_used: [] // Could be populated from cart/wishlist context
            });

            const planData = response.data;
            setPlan(planData);
            const planKey = user ? `skinsense_care_plan_${user.email}` : 'skinsense_care_plan';
            localStorage.setItem(planKey, JSON.stringify(planData));
            toast.success("AI routine generated successfully!", { icon: "✨" });

        } catch (e) {
            console.error('Care plan generation failed:', e);
            toast.error('Could not generate plan. Please ensure the backend is running.');
        } finally {
            setIsGenerating(false);
        }
    };

    const toggleTask = (weekId, time, index) => {
        // Basic local state toggle for demo
        const key = `done_${weekId}_${time}_${index}`;
        if (localStorage.getItem(key)) {
            localStorage.removeItem(key);
        } else {
            localStorage.setItem(key, 'true');
        }
        // Force re-render properly by updating a unique state
        setUpdateTrigger(prev => prev + 1);
    };

  if (!latestScan) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center pt-20">
        <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} className="max-w-md bg-[rgba(255,255,255,0.02)] border border-glass rounded-[30px] p-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-[rgba(255,255,255,0.05)] rounded-full flex items-center justify-center text-accent-cyan text-3xl mb-6">
            <FaFirstOrderAlt />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">No scan data found</h2>
          <p className="text-text-muted mb-8">We need to analyse your skin before we can generate a personalized AI care plan.</p>
          <button onClick={() => navigate('/analysis')} className="w-full py-4 rounded-full bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold flex items-center justify-center gap-2">
            Run Analysis <FaArrowRight />
          </button>
        </motion.div>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        {/* CSS DNA Animation */}
        <div className="relative w-24 h-48 flex items-center justify-center mb-8">
          <div className="absolute w-1 h-32 bg-accent-pink/30 rounded-full animate-[spin_3s_linear_infinite]" style={{ transformOrigin: 'center left' }}></div>
          <div className="absolute w-1 h-32 bg-accent-cyan/30 rounded-full animate-[spin_3s_linear_infinite_reverse]" style={{ transformOrigin: 'center right' }}></div>
          <FaDna className="text-6xl text-text-primary animate-pulse" />
        </div>
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-pink to-accent-cyan mb-2">
          Skinwise AI
        </h2>
        <motion.p key={loadingText} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="text-text-muted">
          {loadingText}
        </motion.p>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 pt-20">
         <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} className="max-w-lg w-full bg-[rgba(255,255,255,0.02)] border border-glass rounded-[30px] p-10 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold font-serif text-text-primary mb-6">Generate Your Plan</h2>
          <div className="flex gap-4 mb-8">
            <div className="flex flex-col items-center px-4 py-2 border border-[rgba(255,255,255,0.1)] rounded-xl">
              <span className="text-2xl font-bold text-accent-pink">{latestScan.acne}</span>
              <span className="text-[10px] text-text-muted uppercase tracking-wider">Acne</span>
            </div>
            <div className="flex flex-col items-center px-4 py-2 border border-[rgba(255,255,255,0.1)] rounded-xl">
              <span className="text-2xl font-bold text-purple-400">{latestScan.dark_circles}</span>
              <span className="text-[10px] text-text-muted uppercase tracking-wider">Dark Circles</span>
            </div>
            <div className="flex flex-col items-center px-4 py-2 border border-[rgba(255,255,255,0.1)] rounded-xl">
              <span className="text-2xl font-bold text-accent-cyan">{latestScan.hyperpigmentation}</span>
              <span className="text-[10px] text-text-muted uppercase tracking-wider">Spots</span>
            </div>
          </div>
          <button onClick={generatePlan} className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary font-bold text-lg shadow-[0_0_30px_rgba(255,107,157,0.4)] transition-transform hover:scale-105">
            Generate AI Plan
          </button>
        </motion.div>
      </div>
    );
  }

  const currentWeekData = plan.weeks.find(w => w.week === activeWeek);

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-pink to-accent-cyan mb-2">Your Care Plan</h1>
          <p className="text-text-muted">Goal: {plan.overall_goal}</p>
        </div>
        <button onClick={generatePlan} className="text-xs px-4 py-2 rounded-full border border-[rgba(255,255,255,0.1)] text-text-muted hover:text-text-primary transition-colors">
          Regenerate Plan
        </button>
      </div>

      {/* Week Tabs */}
      <div className="flex bg-[rgba(255,255,255,0.02)] border border-glass rounded-full p-1 mb-8 overflow-x-auto">
        {[1,2,3,4].map(w => (
          <button 
            key={w}
            onClick={() => setActiveWeek(w)}
            className={`flex-1 min-w-[100px] py-3 rounded-full text-sm font-bold transition-all ${activeWeek === w ? 'bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary shadow-lg' : 'text-text-muted hover:text-text-primary'}`}
          >
            Week {w}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={activeWeek}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
          className="flex flex-col gap-6"
        >
          {/* Focus Banner */}
          <div className="w-full py-4 px-6 rounded-[20px] bg-gradient-to-r from-accent-pink/20 to-accent-cyan/20 border border-white/10 flex items-center gap-3">
            <FaLightbulb className="text-accent-gold text-xl" />
            <span className="text-text-primary font-medium">Focus: {currentWeekData.focus}</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Morning Routine */}
            <div className="flex-1 bg-white/40 backdrop-blur-md shadow-sm border border-white/50 rounded-[30px] p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-glass">
                <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold">
                  <FaSun />
                </div>
                <h3 className="text-xl font-bold text-text-primary">Morning Routine</h3>
              </div>
              
              <div className="flex flex-col gap-4 relative">
                <div className="absolute left-6 top-6 bottom-6 w-px bg-glass z-0"></div>
                {currentWeekData.morning_routine.map((step, idx) => {
                  const isDone = localStorage.getItem(`done_${activeWeek}_am_${idx}`);
                  return (
                    <div key={idx} className="relative z-10 flex gap-4 cursor-pointer" onClick={() => toggleTask(activeWeek, 'am', idx)}>
                      <div className={`w-12 h-12 rounded-full border-2 border-bg-primary flex flex-shrink-0 items-center justify-center text-sm font-bold transition-colors ${isDone ? 'bg-green-500 text-bg-primary' : 'bg-gradient-to-br from-accent-pink to-accent-cyan text-text-primary'}`}>
                        {isDone ? <FaCheck /> : idx + 1}
                      </div>
                      <div className={`flex-1 ${isDone ? 'bg-[#1b3d2b] border-[#2d8f52]' : 'bg-gradient-to-r from-[#6b2141] to-[#4a152c] border-transparent'} shadow-[0_8px_20px_rgba(107,33,65,0.3)] rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(107,33,65,0.5)] group`}>
                        <div className="flex justify-between items-start mb-1">
                          <span className={`text-sm font-bold ${isDone ? 'text-green-500 line-through opacity-70' : 'text-[#ffc2d4]'}`}>{step.step}</span>
                          <span className={`text-[10px] px-2 py-1 rounded font-medium ${isDone ? 'bg-green-500/20 text-green-300' : 'bg-white/10 text-white/90'}`}>{step.duration}</span>
                        </div>
                        <p className={`text-lg font-medium transition-colors ${isDone ? 'text-white/50 line-through' : 'text-white'} group-hover:text-[#ffc2d4]`}>{step.product}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Night Routine */}
            <div className="flex-1 bg-white/40 backdrop-blur-md shadow-sm border border-white/50 rounded-[30px] p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-glass">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <FaMoon />
                </div>
                <h3 className="text-xl font-bold text-text-primary">Night Routine</h3>
              </div>
              
              <div className="flex flex-col gap-4 relative">
                <div className="absolute left-6 top-6 bottom-6 w-px bg-glass z-0"></div>
                {currentWeekData.night_routine.map((step, idx) => {
                  const isDone = localStorage.getItem(`done_${activeWeek}_pm_${idx}`);
                  return (
                    <div key={idx} className="relative z-10 flex gap-4 cursor-pointer" onClick={() => toggleTask(activeWeek, 'pm', idx)}>
                      <div className={`w-12 h-12 rounded-full border-2 border-bg-primary flex flex-shrink-0 items-center justify-center text-sm font-bold transition-colors ${isDone ? 'bg-green-500 text-bg-primary' : 'bg-gradient-to-br from-[#1e1a4f] to-[#0d0d1a] border-glass text-white'}`}>
                        {isDone ? <FaCheck /> : idx + 1}
                      </div>
                      <div className={`flex-1 ${isDone ? 'bg-[#1b3d2b] border-[#2d8f52]' : 'bg-gradient-to-r from-[#6b2141] to-[#4a152c] border-transparent'} shadow-[0_8px_20px_rgba(107,33,65,0.3)] rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(107,33,65,0.5)] group`}>
                        <div className="flex justify-between items-start mb-1">
                          <span className={`text-sm font-bold ${isDone ? 'text-green-500 line-through opacity-70' : 'text-[#d8b6e6]'}`}>{step.step}</span>
                          <span className={`text-[10px] px-2 py-1 rounded font-medium ${isDone ? 'bg-green-500/20 text-green-300' : 'bg-white/10 text-white/90'}`}>{step.duration}</span>
                        </div>
                        <p className={`text-lg font-medium transition-colors ${isDone ? 'text-white/50 line-through' : 'text-white'} group-hover:text-[#d8b6e6]`}>{step.product}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="w-full bg-[rgba(255,255,255,0.02)] border border-glass rounded-[20px] p-5 text-center text-text-muted text-sm italic">
            " {currentWeekData.tip} "
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
