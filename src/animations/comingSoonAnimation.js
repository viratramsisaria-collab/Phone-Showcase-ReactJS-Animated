import gsap from "gsap";

export const comingSoonAnimation = (title, subtitle) => {
    if (!title || !subtitle) return;

    gsap.set([title, subtitle], {
        clearProps: "all",
        opacity: 1,
        y: 0,
    });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: title,
            start: "top 80%",
        },
    });

    tl.fromTo(
        title,
        {
            opacity: 0,
            scale: 0.4,
            rotateX: 80,
            filter: "blur(25px)",
        },
        {
            opacity: 1,
            scale: 1,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 1.8,
            ease: "expo.out",
        }
    )

        .fromTo(
            subtitle,
            {
                opacity: 0,
                y: 60,
                letterSpacing: "0.5em",
            },
            {
                opacity: 1,
                y: 0,
                letterSpacing: "0.2em",
                duration: 1,
                ease: "power3.out",
            },
            "-=1"
        );
};