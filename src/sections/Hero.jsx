import { useEffect, useRef } from "react";
import heroPhone from "../assets/hero-phone.png";
import { heroAnimation } from "../animations/heroAnimation";

const Hero = () => {
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (
      !badgeRef.current ||
      !titleRef.current ||
      !textRef.current ||
      !imageRef.current
    ) return;

    heroAnimation(
      badgeRef.current,
      titleRef.current,
      textRef.current,
      imageRef.current
    );
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">

      <div className="space-y-8">

        <p ref={badgeRef} className="uppercase tracking-[0.4em] text-cyan-300 text-sm">
          The Future Has Arrived
        </p>

        <h1 ref={titleRef} className="text-6xl md:text-8xl font-bold uppercase">
          AETHER X
        </h1>

        <p ref={textRef} className="text-white/60 max-w-xl mx-auto">
          The world’s first neural smartphone from 2167.
        </p>

        <img
          ref={imageRef}
          src={heroPhone}
          className="w-[700px] mx-auto"
        />

      </div>

    </section>
  );
};

export default Hero;