import gsap from "gsap";

export const pricingAnimation = (section, price, button) => {
    if (!section || !price || !button) return;

    gsap.set([price, button], {
        clearProps: "all",
        opacity: 1,
        y: 0,
    });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
        },
    });

    tl.fromTo(
        price,
        {
            opacity: 0,
            scale: 2,
            filter: "blur(20px)",
        },
        {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.8,
            ease: "expo.out",
        }
    )

        .fromTo(
            button,
            {
                opacity: 0,
                y: 80,
                scale: 0.8,
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1.2,
                ease: "power4.out",
            },
            "-=1"
        );

    // luxury pulse glow
    gsap.to(button, {
        boxShadow: "0px 0px 40px rgba(34,211,238,0.7)",
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
    });
};