const InfoCard = ({ title, text }) => {
    return (
        <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <h3 className="text-xl mb-4 uppercase tracking-[0.15em]">
                {title}
            </h3>

            <p className="text-white/60 leading-relaxed text-sm">
                {text}
            </p>
        </div>
    );
};

export default InfoCard;