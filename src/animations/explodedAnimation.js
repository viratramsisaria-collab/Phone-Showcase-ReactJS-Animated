import gsap from "gsap";

export const explodedAnimation = (image, text) => {
    if (!image || !text) return;

    gsap.set([image, text], {
        clearProps: "all",
        opacity: 1,
        y: 0,
    });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: image,
            start: "top 80%",
        },
    });

    tl.fromTo(
        image,
        {
            opacity: 0,
            y: 250,
            rotateZ: 12,
            scale: 1.2,
            filter: "blur(15px)",
        },
        {
            opacity: 1,
            y: 0,
            rotateZ: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.8,
            ease: "expo.out",
        }
    )

        .fromTo(
            text,
            {
                opacity: 0,
                x: -120,
                skewX: 10,
            },
            {
                opacity: 1,
                x: 0,
                skewX: 0,
                duration: 1.2,
                ease: "power4.out",
            },
            "-=1.2"
        );

    // subtle mechanical motion
    gsap.to(image, {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
    });
};