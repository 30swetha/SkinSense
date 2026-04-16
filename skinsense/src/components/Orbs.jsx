export default function Orbs() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-pink/20 rounded-full blur-[120px] mix-blend-screen animate-[float_10s_ease-in-out_infinite_alternate]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-cyan/20 rounded-full blur-[120px] mix-blend-screen animate-[float_12s_ease-in-out_infinite_alternate-reverse]" />
            <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-purple-500/15 rounded-full blur-[100px] mix-blend-screen animate-[float_8s_ease-in-out_infinite_alternate]" />
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

            {/* Floating 3D Orbs */}
            <div className="absolute w-[500px] h-[500px] top-[-100px] left-[-100px] rounded-full opacity-15 blur-[80px] animate-[float1_8s_infinite] bg-[radial-gradient(circle,#ff6b9d,transparent_70%)]" />
            <div className="absolute w-[400px] h-[400px] top-[30%] right-[-50px] rounded-full opacity-10 blur-[60px] animate-[float2_10s_infinite] bg-[radial-gradient(circle,#00d4ff,transparent_70%)]" />
            <div className="absolute w-[300px] h-[300px] bottom-[-50px] left-[30%] rounded-full opacity-[0.08] blur-[70px] animate-[float3_12s_infinite] bg-[radial-gradient(circle,#a855f7,transparent_70%)]" />
        </div>
    );
}
