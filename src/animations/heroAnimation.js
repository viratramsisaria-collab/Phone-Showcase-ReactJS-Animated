import gsap from "gsap";

export const heroAnimation = (badge, title, text, image) => {
    if (!badge || !title || !text || !image) return;

    // reset to avoid black screen bugs
    gsap.set([badge, title, text, image], {
        clearProps: "all",
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
    });

    const tl = gsap.timeline();

    tl.fromTo(
        badge,
        {
            opacity: 0,
            y: 50,
            filter: "blur(10px)",
        },
        {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
        }
    )

        .fromTo(
            title,
            {
                opacity: 0,
                y: 80,
                scale: 1.3,
                filter: "blur(20px)",
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                duration: 1.2,
                ease: "expo.out",
            },
            "-=0.4"
        )

        .fromTo(
            text,
            {
                opacity: 0,
                y: 40,
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: "power2.out",
            },
            "-=0.6"
        )

        .fromTo(
            image,
            {
                opacity: 0,
                y: 120,
                scale: 0.85,
                rotateX: 20,
                filter: "blur(15px)",
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
                filter: "blur(0px)",
                duration: 1.4,
                ease: "power4.out",
            },
            "-=0.7"
        );

    // FLOATING EFFECT (safe continuous motion)
    gsap.to(image, {
        y: -12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
    });
};