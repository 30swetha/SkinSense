import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { FaFireAlt, FaBoxOpen, FaMagic, FaChartLine } from 'react-icons/fa';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const passportKey = user ? `beauty_passport_${user.email}` : 'beauty_passport';
        const passportData = JSON.parse(localStorage.getItem(passportKey) || '[]');
        setHistory(passportData);

        // Format for Recharts
        const formatted = passportData.map(scan => {
            const date = new Date(scan.date);
            return {
                name: `${date.getDate()}/${date.getMonth()+1}`,
        Acne: scan.acne,
        'Dark Circles': scan.dark_circles,
        Hyperpigmentation: scan.hyperpigmentation
      };
    });
    setChartData(formatted);
  }, []);

  const getLatest = () => history[history.length - 1] || null;
  const getPrevious = () => history.length > 1 ? history[history.length - 2] : null;

  const latest = getLatest();
  const prev = getPrevious();

  const getImprovement = () => {
    if (!latest || !prev) return null;
    const currentAvg = (latest.acne + latest.dark_circles + latest.hyperpigmentation) / 3;
    const prevAvg = (prev.acne + prev.dark_circles + prev.hyperpigmentation) / 3;
    const diff = prevAvg - currentAvg; // Lower score is better, so positive diff means improvement
    return diff.toFixed(1);
  };

  const improvement = getImprovement();

  const radarData = latest ? [
    { subject: 'Acne', A: 100 - latest.acne, fullMark: 100 },
    { subject: 'Dark Circles', A: 100 - latest.dark_circles, fullMark: 100 },
    { subject: 'Spots', A: 100 - latest.hyperpigmentation, fullMark: 100 },
    { subject: 'Hydration', A: 75, fullMark: 100 }, // Mock
    { subject: 'Texture', A: 82, fullMark: 100 },     // Mock
  ] : [];

  // Seed demo data handler
  const seedDemoData = () => {
    const fakeData = [
      { date: new Date(Date.now() - 35*86400000).toISOString(), acne: 75, dark_circles: 60, hyperpigmentation: 50, overall_health_score: 38 },
      { date: new Date(Date.now() - 28*86400000).toISOString(), acne: 65, dark_circles: 55, hyperpigmentation: 45, overall_health_score: 45 },
      { date: new Date(Date.now() - 21*86400000).toISOString(), acne: 50, dark_circles: 50, hyperpigmentation: 40, overall_health_score: 53 },
      { date: new Date(Date.now() - 14*86400000).toISOString(), acne: 40, dark_circles: 40, hyperpigmentation: 35, overall_health_score: 61 },
      { date: new Date(Date.now() - 7*86400000).toISOString(), acne: 30, dark_circles: 35, hyperpigmentation: 30, overall_health_score: 68 },
      { date: new Date().toISOString(), acne: 20, dark_circles: 25, hyperpigmentation: 25, overall_health_score: 76 },
    ];
    const passportKey = user ? `beauty_passport_${user.email}` : 'beauty_passport';
    localStorage.setItem(passportKey, JSON.stringify(fakeData));
    window.location.reload();
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[rgba(13,13,26,0.9)] border border-glass p-3 rounded-lg shadow-xl text-xs">
          <p className="font-bold text-text-primary mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-[1400px] mx-auto flex flex-col md:flex-row gap-8">
      
      {/* Sidebar */}
      <div className="w-full md:w-[260px] flex-shrink-0 flex flex-col gap-6">
        <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-6 flex flex-col items-center text-center backdrop-blur-md">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-pink to-accent-cyan flex items-center justify-center text-3xl font-bold text-text-primary shadow-[0_0_20px_rgba(0,212,255,0.3)] mb-4">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <h2 className="text-xl font-bold text-text-primary">{user?.name}</h2>
          <p className="text-sm text-text-muted">{user?.email}</p>
          
          <button 
            onClick={() => navigate('/analysis')}
            className="w-full mt-6 py-2.5 rounded-full bg-gradient-to-r from-accent-pink to-accent-cyan text-text-primary text-sm font-bold shadow-lg shadow-accent-pink/20 transition-transform hover:scale-105"
          >
            Analyse Skin Now
          </button>
        </div>

        <nav className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-4 flex flex-col gap-2 backdrop-blur-md">
           <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] text-text-primary font-medium border-l-2 border-accent-cyan">
             <FaChartLine /> Overview
           </a>
           <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-[rgba(255,255,255,0.02)] hover:text-text-primary transition-colors">
             <FaMagic /> Skin History
           </a>
           <button onClick={() => navigate('/care-plan')} className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-[rgba(255,255,255,0.02)] hover:text-text-primary transition-colors text-left">
             <FaFireAlt /> Care Plan
           </button>
           <button onClick={() => navigate('/cart')} className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-[rgba(255,255,255,0.02)] hover:text-text-primary transition-colors text-left">
             <FaBoxOpen /> My Orders
           </button>
           <button onClick={() => { logout(); navigate('/login'); }} className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#e44d71] hover:bg-[#e44d71]/10 transition-colors text-left mt-4 border border-[#e44d71]/20">
             Log Out
           </button>
        </nav>

        {/* Dev Mode Button */}
        <button onClick={seedDemoData} className="text-xs text-text-muted opacity-50 hover:opacity-100 hover:text-accent-pink text-center py-2">
          Seed Demo Data (Dev)
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Beauty Passport Hero Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative w-full rounded-[30px] p-[1px] overflow-hidden group"
        >
          {/* Holographic Shimmer Border */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent-pink via-accent-cyan to-accent-pink bg-[length:200%_100%] animate-[shimmer_4s_linear_infinite]" />
          
          <div className="relative h-full w-full bg-gradient-to-br from-[#7d2645] to-[#3a0d1d] rounded-[29px] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between overflow-hidden shadow-[inset_0_0_20px_rgba(255,172,186,0.1)]">
            {/* Background noise/glow inside card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffa4b6]/20 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#e44d71]/20 rounded-full blur-[80px]" />

            <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left mb-6 md:mb-0">
              <span className="text-xs font-bold tracking-widest text-[#ffa4b6] uppercase mb-2">Beauty Passport</span>
              <h1 className="text-3xl md:text-4xl font-serif font-extrabold text-white mb-2 drop-shadow-lg tracking-wider">
                ID: <span className="text-[#ffcedb]">SK-{user?.id?.substring(0,6).toUpperCase() || '123456'}</span>
              </h1>
              <p className="text-[#ffe4eb]/70 text-sm font-medium">Member since 2024</p>
            </div>

            <div className="relative z-10 flex items-center gap-6">
              {latest ? (
                <>
                  <div className="text-center bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-sm border border-white/20 shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
                    <p className="text-sm text-[#ffe4eb]/90 mb-1 font-semibold tracking-wide uppercase">Health Score</p>
                    <p className="text-5xl font-extrabold text-white drop-shadow-[0_0_15px_rgba(255,206,219,0.5)]">{latest.overall_health_score}</p>
                  </div>
                </>
              ) : (
                <p className="text-[#ffe4eb]/80 text-sm italic">No scans yet. Analyse your skin!</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-5">
            <p className="text-xs text-text-muted mb-2">Latest Scan</p>
            <p className="text-lg font-bold text-text-primary">{latest ? new Date(latest.date).toLocaleDateString() : '--'}</p>
          </div>
          <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-5">
            <p className="text-xs text-text-muted mb-2">Improvement</p>
            <p className={`text - lg font - bold ${ improvement > 0 ? 'text-green-400' : improvement < 0 ? 'text-red-400' : 'text-text-primary' } flex items - center`}>
              {improvement ? `${ improvement > 0 ? '+' : '' }${ improvement }% ` : '--'}
            </p>
          </div>
          <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-5">
            <p className="text-xs text-text-muted mb-2">Products Used</p>
            <p className="text-lg font-bold text-text-primary">{latest ? (history.length * 2) : 0}</p>
          </div>
          <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-5">
            <p className="text-xs text-text-muted mb-2 flex items-center gap-1">Streak <FaFireAlt className="text-accent-gold" /></p>
            <p className="text-lg font-bold text-text-primary">{latest ? `${history.length} Days` : '0 Days'}</p>
          </div>
        </div>

        {/* Charts Section */}
        {latest ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Line Chart */}
            <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-6 h-[350px]">
              <h3 className="text-text-primary font-bold mb-6">Condition Trends Over Time</h3>
              <ResponsiveContainer width="100%" height="85%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="Acne" stroke="#ff6b9d" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                  <Line type="monotone" dataKey="Dark Circles" stroke="#a855f7" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
                  <Line type="monotone" dataKey="Hyperpigmentation" stroke="#00d4ff" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Radar Chart */}
            <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-6 h-[350px]">
              <h3 className="text-text-primary font-bold mb-2">Your Skin Profile</h3>
              <p className="text-xs text-text-muted mb-4">(Higher is healthier)</p>
              <ResponsiveContainer width="100%" height="85%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 11 }} />
                  <Radar name="Profile" dataKey="A" stroke="#00d4ff" fill="url(#radarGradient)" fillOpacity={0.5} strokeWidth={2} />
                  <defs>
                    <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff6b9d" />
                      <stop offset="100%" stopColor="#00d4ff" />
                    </linearGradient>
                  </defs>
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        ) : (
          <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-12 text-center flex flex-col items-center justify-center">
            <div className="text-5xl mb-4 opacity-50 animate-pulse">✨</div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Your Dashboard is Empty</h3>
            <p className="text-text-muted mb-6 max-w-sm">Scan your face to generate clinical skin insights, track progress over time, and get AI recommendations.</p>
            <button onClick={() => navigate('/analysis')} className="px-6 py-2 rounded-full border border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10 transition-colors">
              Start Analysis Let's Go
            </button>
          </div>
        )}

        {/* History Table */}
        {history.length > 0 && (
          <div className="bg-[rgba(255,255,255,0.02)] border border-glass rounded-[24px] p-6 overflow-x-auto">
            <h3 className="text-text-primary font-bold mb-6">Scan History</h3>
            <table className="w-full min-w-[600px] text-sm text-left text-text-muted">
              <thead className="text-xs uppercase text-text-primary border-b border-glass">
                <tr>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Health Score</th>
                  <th className="px-4 py-3 font-semibold text-accent-pink">Acne Severity</th>
                  <th className="px-4 py-3 font-semibold text-purple-400">Dark Circles</th>
                  <th className="px-4 py-3 font-semibold text-accent-cyan">Hyperpigmentation</th>
                </tr>
              </thead>
              <tbody>
                {[...history].reverse().map((scan, i) => (
                  <tr key={i} className="border-b border-glass/50 hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                    <td className="px-4 py-4">{new Date(scan.date).toLocaleString()}</td>
                    <td className="px-4 py-4 font-bold text-text-primary">{scan.overall_health_score}</td>
                    <td className="px-4 py-4">{scan.acne}%</td>
                    <td className="px-4 py-4">{scan.dark_circles}%</td>
                    <td className="px-4 py-4">{scan.hyperpigmentation}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}} />
    </div>
  );
}
