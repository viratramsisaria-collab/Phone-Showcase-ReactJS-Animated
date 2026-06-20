import { useEffect, useRef } from "react";
import pricingImage from "../assets/pricing.png";

import GlowButton from "../components/GlowButton";
import { pricingAnimation } from "../animations/pricingAnimation";

const Pricing = () => {
    const sectionRef = useRef(null);
    const priceRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        if (!sectionRef.current || !priceRef.current || !buttonRef.current) return;

        pricingAnimation(
            sectionRef.current,
            priceRef.current,
            buttonRef.current
        );
    }, []);

    return (
        <section ref={sectionRef} className="min-h-screen flex items-center justify-center text-center relative">

            <img
                src={pricingImage}
                className="absolute inset-0 w-full h-full object-cover opacity-30"
            />

            <div className="relative space-y-8">

                <p className="uppercase tracking-[0.5em] text-cyan-300 text-sm">
                    Neural Access Tier
                </p>

                <h1 ref={priceRef} className="text-6xl md:text-8xl font-bold leading-tight">
                    $1,200<br />
                    ENTRY KEY
                </h1>

                <p className="text-white/60 max-w-md mx-auto text-sm md:text-base">
                    Access to AETHER X is restricted to early neural adopters.
                    Each unit is encrypted with a unique quantum identity key and cannot be duplicated.
                </p>

                {/* ACCESS LEVELS */}
                <div className="flex flex-col items-center gap-2 text-xs text-white/40 tracking-[0.3em] uppercase">
                    <span>Tier 01: Research Units — Limited</span>
                    <span>Tier 02: Developer Access — Closed</span>
                    <span className="text-cyan-300">Tier 03: Public Release — Pending</span>
                </div>

                <div ref={buttonRef}>
                    <GlowButton text="Request Access" />
                </div>

            </div>

        </section>
    );
};

export default Pricing;