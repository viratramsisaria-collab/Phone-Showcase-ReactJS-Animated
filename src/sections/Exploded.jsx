import { useEffect, useRef } from "react";
import explodedPhone from "../assets/exploded-phone.png";

import SectionHeading from "../components/SectionHeading";
import { explodedAnimation } from "../animations/explodedAnimation";

const Exploded = () => {
    const imageRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        if (!imageRef.current || !textRef.current) return;

        explodedAnimation(imageRef.current, textRef.current);
    }, []);

    return (
        <section className="min-h-screen flex items-center px-6">

            <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">

                <div ref={textRef} className="space-y-8">

                    <SectionHeading
                        title="Neural Disassembly Lab"
                        subtitle="A full structural breakdown of the AETHER X architecture."
                    />

                    {/* CORE STATEMENT */}
                    <div className="space-y-3">
                        <h3 className="text-xl text-cyan-300 tracking-wide">
                            Internal System Overview
                        </h3>

                        <p className="text-white/60 leading-relaxed">
                            Every component inside AETHER X is engineered at quantum density scale.
                            The device operates as a layered neural ecosystem rather than a traditional smartphone.
                        </p>
                    </div>

                    {/* TECH BREAKDOWN */}
                    <div className="space-y-4 text-white/60 text-sm">

                        <div>
                            <span className="text-cyan-300">• Quantum Core Matrix:</span>
                            Processes multi-dimensional AI inference in real time.
                        </div>

                        <div>
                            <span className="text-cyan-300">• Neural Signal Bus:</span>
                            Transfers thought-to-command data across system layers.
                        </div>

                        <div>
                            <span className="text-cyan-300">• Holographic Projection Engine:</span>
                            Renders UI into spatial 3D fields above device surface.
                        </div>

                        <div>
                            <span className="text-cyan-300">• Bio-Adaptive Layer:</span>
                            Adjusts performance based on user neurological patterns.
                        </div>

                    </div>

                </div>

                <img
                    ref={imageRef}
                    src={explodedPhone}
                    className="rounded-2xl"
                />

            </div>

        </section>
    );
};

export default Exploded;