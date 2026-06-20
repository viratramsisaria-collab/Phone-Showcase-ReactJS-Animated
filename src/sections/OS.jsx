import { useEffect, useRef } from "react";
import futureOS from "../assets/future-os.png";

import SectionHeading from "../components/SectionHeading";
import InfoCard from "../components/InfoCard";

import { osAnimation } from "../animations/osAnimation";

const OS = () => {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);
    const cardsRef = useRef(null);

    useEffect(() => {
        if (!sectionRef.current || !imageRef.current || !cardsRef.current) return;

        osAnimation(
            sectionRef.current,
            imageRef.current,
            cardsRef.current.children
        );
    }, []);

    return (
        <section ref={sectionRef} className="min-h-screen flex items-center px-6">

            <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">

                <img ref={imageRef} src={futureOS} className="rounded-2xl" />

                <div className="space-y-10">

                    <SectionHeading
                        title="Neural OS"
                        subtitle="A self-evolving operating system built for post-human computing."
                    />

                    {/* CORE FEATURE */}
                    <div className="space-y-3">
                        <h3 className="text-xl text-cyan-300 tracking-wide">
                            Core Intelligence Layer
                        </h3>
                        <p className="text-white/60 leading-relaxed">
                            The OS predicts user intent before interaction begins. Every gesture,
                            glance, and pause is processed by an adaptive neural model running locally
                            on quantum silicon cores.
                        </p>
                    </div>

                    {/* CARDS */}
                    <div ref={cardsRef} className="space-y-4">

                        <InfoCard
                            title="Quantum AI Core"
                            text="Self-learning system that evolves with user behavior patterns."
                        />

                        <InfoCard
                            title="Holographic UI Layer"
                            text="3D floating interface rendered in real-time spatial depth."
                        />

                        <InfoCard
                            title="Memory Compression Engine"
                            text="Stores years of interaction data in ultra-dense neural memory blocks."
                        />

                        <InfoCard
                            title="Zero-Lag Prediction"
                            text="Preloads actions before user input is completed."
                        />

                    </div>

                </div>

            </div>

        </section>
    );
};

export default OS;