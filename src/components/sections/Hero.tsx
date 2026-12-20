"use client";

import { LocalizedText, LanguageSwitch } from "@/components/layout/LanguageProvider";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import PortfolioBackground from "@/components/ui/PortfolioBackground";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef<HTMLElement | null>(null);
    const titleScrollRef = useRef<HTMLDivElement | null>(null);
    const titleIntroRef = useRef<HTMLDivElement | null>(null);
    const aboutRef = useRef<HTMLDivElement | null>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const titleIntro = titleIntroRef.current;
            const titleScroll = titleScrollRef.current;
            const hero = heroRef.current;
            const about = aboutRef.current;

            if (!titleIntro || !titleScroll || !hero || !about) return;


            if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
                const intro = gsap.fromTo(
                    titleIntro,
                    { opacity: 0, y: 100, scale: 0.8 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 1.4,
                        delay: 0.3,
                        ease: "power3.out",
                        paused: true,
                    }
                );

                // Wait for both styles, but still reveal the title if a font fails.
                Promise.allSettled([
                    document.fonts.load('400 1em "Instrument Serif"'),
                    document.fonts.load('italic 400 1em "Instrument Serif"'),
                ]).then(() => {
                    if (!ctx.isReverted) intro.restart(true);
                });
            }

            // Scroll
            gsap.to(titleScroll, {
                y: -400,
                scale: 0.8,
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            // Scroll about section
            gsap.to(about, {
                y: -200,
                scale: 0.8,
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: hero,
                    start: "10% top",
                    end: "100% top",
                    scrub: 1,
                },
            });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative flex min-h-svh w-full flex-col overflow-hidden pt-[max(7.5rem,25svh)] pb-[max(5rem,12svh)]"
        >
            {/* Gradient Waves background */}
            <PortfolioBackground />

            {/* Navigation */}
            <nav className="absolute top-6 left-6 right-6 z-10 flex flex-wrap items-center justify-between gap-y-2 text-[11px] uppercase tracking-[0.12em] md:top-8 md:left-8 md:right-8">
                <span>
                    José Acosta
                </span>

                <div className="ml-auto flex items-center gap-2 whitespace-nowrap max-[360px]:text-[10px] max-[360px]:tracking-[0.06em] sm:gap-6">
                    <a
                        href="#work"
                        className="group relative inline-block"
                    >
                        <LocalizedText id="nav.work" />

                        <span className="absolute bottom-[-3px] left-1/2 h-px w-0 -translate-x-1/2 bg-current transition-all duration-300 group-hover:w-full" />
                    </a>

                    <a
                        href="#about"
                        className="group relative inline-block"
                    >
                        <LocalizedText id="nav.about" />

                        <span className="absolute bottom-[-3px] left-1/2 h-px w-0 -translate-x-1/2 bg-current transition-all duration-300 group-hover:w-full" />
                    </a>

                    <a
                        href="#contact"
                        className="group relative inline-block"
                    >
                        <LocalizedText id="nav.contact" />

                        <span className="absolute bottom-[-3px] left-1/2 h-px w-0 -translate-x-1/2 bg-current transition-all duration-300 group-hover:w-full" />
                    </a>
                    <LanguageSwitch />
                </div>
            </nav>

            {/* Main title */}
            <div
                ref={titleScrollRef}
                className="pointer-events-none relative z-10 flex justify-center"
            >
                <div ref={titleIntroRef} className="hero-title-intro">
                    <h1 className="font-instrument pb-[0.24em] text-center text-[clamp(min(25vw,6rem),21vw,22rem)] font-normal leading-[0.75] tracking-[-0.05em]">
                        <span>JOSÉ </span>
                        <span className="italic">
                            ACOSTA
                        </span>
                    </h1>
                </div>
            </div>

            {/* About + social links */}
            <div
                ref={aboutRef}
                className="relative z-10 mx-[5%] mt-auto max-w-xl"
            >
                <p className="font-instrument mb-8 max-w-xl text-[clamp(1.25rem,6.4vw,1.5rem)] leading-[1.1] tracking-[-0.02em] md:text-3xl">
                    <LocalizedText id="hero.intro" />
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs italic uppercase tracking-[0.12em] sm:gap-x-8 sm:text-sm">
                    <a
                        href="https://www.instagram.com/jooseacostaa/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group pointer-events-auto relative inline-block"
                    >
                        Instagram

                        <span className="absolute bottom-[-4px] left-1/2 h-px w-0 -translate-x-1/2 bg-current transition-all duration-300 group-hover:w-full" />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/jos%C3%A9-luis-acosta-naranjo-1119593b7/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group pointer-events-auto relative inline-block"
                    >
                        LinkedIn

                        <span className="absolute bottom-[-4px] left-1/2 h-px w-0 -translate-x-1/2 bg-current transition-all duration-300 group-hover:w-full" />
                    </a>

                    <a
                        href="https://github.com/jooseacostaa/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group pointer-events-auto relative inline-block"
                    >
                        GitHub

                        <span className="absolute bottom-[-4px] left-1/2 h-px w-0 -translate-x-1/2 bg-current transition-all duration-300 group-hover:w-full" />
                    </a>
                </div>
            </div>

            {/* Scroll */}
            <span className="absolute bottom-6 right-6 z-10 text-[11px] uppercase tracking-[0.12em] md:bottom-8 md:right-8">
                <LocalizedText id="hero.scroll" />
            </span>
        </section>
    );
};

export default Hero;
