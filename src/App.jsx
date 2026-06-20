import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import OS from "./sections/OS";
import ComingSoon from "./sections/ComingSoon";
import Exploded from "./sections/Exploded";
import Pricing from "./sections/Pricing";

const App = () => {
  const introRef = useRef(null);
  const textRef = useRef(null);
  const [loadingDone, setLoadingDone] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setLoadingDone(true),
    });

    tl.fromTo(
      introRef.current,
      { opacity: 1 },
      { opacity: 1, duration: 0.5 }
    )

      // glitch flicker effect
      .to(textRef.current, {
        textShadow: "0 0 20px #22d3ee",
        scale: 1.1,
        duration: 0.2,
        repeat: 5,
        yoyo: true,
        ease: "power2.inOut",
      })

      // fade out intro
      .to(introRef.current, {
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      });
  }, []);

  return (
    <>
      {/* 🔥 INTRO SCREEN */}
      {!loadingDone && (
        <div
          ref={introRef}
          className="fixed inset-0 bg-black flex items-center justify-center z-50"
        >
          <h1
            ref={textRef}
            className="text-cyan-300 text-3xl md:text-5xl tracking-[0.5em] font-light"
          >
            AETHER SYSTEM BOOTING
          </h1>
        </div>
      )}

      {/* 🔥 MAIN APP */}
      <main className="bg-black text-white overflow-hidden">
        <Navbar />
        <Hero />
        <OS />
        <ComingSoon />
        <Exploded />
        <Pricing />
      </main>
    </>
  );
};

export default App;