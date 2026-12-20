"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroTitle() {
    const titleRef = useRef<HTMLHeadingElement>(null);

    useLayoutEffect(() => {
        const title = titleRef.current;
        const hero = title?.closest("section");
        if (!title || !hero) return;

        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            const letters = Array.from(title.querySelectorAll<HTMLElement>("[data-letter]"));
            const spring = { duration: 0.85, ease: "elastic.out(1, 0.55)" };
            const ripples = letters.map((letter) => {
                const lift = gsap.quickTo(letter, "yPercent", spring);
                const tilt = gsap.quickTo(letter, "rotation", spring);
                const stretch = gsap.quickTo(letter, "scaleY", spring);

                return (wave: number, slope: number) => {
                    lift(-16 * wave);
                    tilt(5 * slope);
                    stretch(1 + 0.065 * wave);
                };
            });

            let active = false;
            const reset = () => {
                if (!active) return;
                active = false;
                ripples.forEach((move) => move(0, 0));
            };

            const followPointer = (event: PointerEvent) => {
                const rect = title.getBoundingClientRect();
                if (!rect.width || !rect.height) return;

                // Use the untransformed glyph positions, including on two-line layouts.
                const x = (event.clientX - rect.left) * title.offsetWidth / rect.width;
                const y = (event.clientY - rect.top) * title.offsetHeight / rect.height;
                if (x < 0 || x > title.offsetWidth || y < 0 || y > title.offsetHeight) {
                    reset();
                    return;
                }

                const height = letters[0].offsetHeight;
                if (!height) return;
                active = true;
                letters.forEach((letter, index) => {
                    const dx = (letter.offsetLeft + letter.offsetWidth / 2 - x) / height;
                    const dy = (letter.offsetTop + height / 2 - y) / height;
                    const distance = Math.hypot(dx, dy);
                    const strength = Math.exp(-1.2 * distance ** 2);
                    ripples[index](strength * Math.cos(distance * 4.2), strength * Math.sin(dx * 4.2));
                });
            };

            // Listen on the section so the canvas still receives pointer events.
            hero.addEventListener("pointermove", followPointer);
            hero.addEventListener("pointerdown", followPointer);
            hero.addEventListener("pointerleave", reset);
            hero.addEventListener("pointercancel", reset);
            window.addEventListener("scroll", reset);
            return () => {
                hero.removeEventListener("pointermove", followPointer);
                hero.removeEventListener("pointerdown", followPointer);
                hero.removeEventListener("pointerleave", reset);
                hero.removeEventListener("pointercancel", reset);
                window.removeEventListener("scroll", reset);
            };
        });

        return () => media.revert();
    }, []);

    return (
        <h1
            ref={titleRef}
            aria-label="José Acosta"
            className="font-instrument relative pb-[0.24em] text-center text-[clamp(min(25vw,6rem),21vw,22rem)] font-normal leading-[0.75] tracking-[-0.05em]"
        >
            {["JOSÉ", "ACOSTA"].map((word, index) => (
                <span key={word} aria-hidden="true">
                    {index > 0 && " "}
                    <span className={index ? "whitespace-nowrap italic" : "whitespace-nowrap"}>
                        {Array.from(word, (letter, i) => (
                            <span key={i} data-letter className="inline-block">{letter}</span>
                        ))}
                    </span>
                </span>
            ))}
        </h1>
    );
}
