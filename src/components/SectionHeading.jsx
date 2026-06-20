const SectionHeading = ({ title, subtitle }) => {
    return (
        <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-semibold uppercase tracking-[0.2em]">
                {title}
            </h1>

            <p className="text-white/60 max-w-xl text-sm md:text-base leading-relaxed">
                {subtitle}
            </p>
        </div>
    );
};

export default SectionHeading;