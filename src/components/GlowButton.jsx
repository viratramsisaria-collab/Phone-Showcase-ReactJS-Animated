const GlowButton = ({ text }) => {
    return (
        <button className="px-8 py-4 border border-cyan-400/40 rounded-full text-sm uppercase tracking-[0.3em] bg-cyan-400/10 hover:bg-cyan-400/20 transition-all duration-300 shadow-[0_0_40px_rgba(34,211,238,0.3)]">
            {text}
        </button>
    );
};

export default GlowButton;