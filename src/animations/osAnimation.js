import gsap from "gsap";

export const osAnimation = (section, image, cards) => {
    if (!section || !image || !cards) return;

    gsap.set([image, ...cards], {
        clearProps: "all",
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "none",
    });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 75%",
        },
    });

    tl.fromTo(
        image,
        {
            opacity: 0,
            y: 200,
            scale: 1.3,
            rotateY: 15,
            filter: "blur(20px)",
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateY: 0,
            filter: "blur(0px)",
            duration: 1.6,
            ease: "expo.out",
        }
    )

        .fromTo(
            cards,
            {
                opacity: 0,
                y: 120,
                rotateX: 20,
            },
            {
                opacity: 1,
                y: 0,
                rotateX: 0,
                duration: 1.2,
                stagger: 0.15,
                ease: "power4.out",
            },
            "-=1"
        );

    // subtle floating energy
    gsap.to(image, {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
    });
};