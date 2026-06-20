import { useEffect, useRef } from "react";
import comingSoon from "../assets/coming-soon.png";
import { comingSoonAnimation } from "../animations/comingSoonAnimation";

const ComingSoon = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useEffect(() => {
        if (!titleRef.current || !subtitleRef.current) return;

        comingSoonAnimation(titleRef.current, subtitleRef.current);
    }, []);

    return (
        <section className="min-h-screen flex items-center justify-center text-center relative">

            <img
                src={comingSoon}
                className="absolute inset-0 w-full h-full object-cover opacity-40"
            />

            <div className="relative space-y-8">

                <p ref={subtitleRef} className="uppercase tracking-[0.5em] text-cyan-300 text-sm">
                    Neural Deployment Sequence
                </p>

                <h1 ref={titleRef} className="text-5xl md:text-8xl font-bold leading-tight">
                    SYSTEM<br />
                    ACTIVATION<br />
                    23.06.2026
                </h1>

                <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
                    The first quantum-linked neural device will synchronize global user consciousness
                    through encrypted AI channels. Access will be limited during initial deployment.
                </p>

                {/* STATUS LINE */}
                <div className="flex justify-center gap-6 text-xs tracking-[0.3em] text-white/40 uppercase">
                    <span>Phase 01: Complete</span>
                    <span>Phase 02: Stabilizing</span>
                    <span className="text-cyan-300">Phase 03: Pending</span>
                </div>

            </div>

        </section>
    );
};

export default ComingSoon;