"use client";

import { LocalizedText, useTranslations } from "@/components/layout/LanguageProvider";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SkillsPanel from "./SkillsPanel";

gsap.registerPlugin(ScrollTrigger);

function AboutIntro() {
    const text = useTranslations()["about.intro"];
    const paragraph = useRef<HTMLParagraphElement>(null);

    useLayoutEffect(() => {
        const element = paragraph.current;
        if (!element) return;

        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(element.children, { opacity: 0.42 }, {
                opacity: 1,
                ease: "none",
                duration: 0.12,
                stagger: { amount: 1 },
                scrollTrigger: {
                    trigger: element,
                    start: "clamp(top 85%)",
                    end: "clamp(bottom 62%)",
                    scrub: 0.35,
                },
            });
        });

        return () => media.revert();
    }, [text]);

    return (
        <p ref={paragraph} className="font-instrument max-w-4xl text-4xl leading-[0.95] tracking-[-0.035em] md:text-6xl">
            {text.split(" ").map((word, i) => (
                <span key={i}>{i > 0 && " "}{word}</span>
            ))}
        </p>
    );
}

const About = () => {
    const [skillsOpen, setSkillsOpen] = useState(false);

    const aboutRef = useRef<HTMLElement | null>(null);
    const titleRef = useRef<HTMLDivElement | null>(null);
    const infoRef = useRef<HTMLDivElement | null>(null);
    const actionsRef = useRef<HTMLDivElement | null>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const about = aboutRef.current;
            const title = titleRef.current;
            const info = infoRef.current;
            const actions = actionsRef.current;

            if (!about || !title || !info || !actions) return;

            const buttons = actions.querySelectorAll(
                ".about-action"
            );

            const details = info.querySelectorAll(
                ".about-detail"
            );

            // -------------------------
            // Initial states
            // -------------------------

            gsap.set(title, {
                opacity: 0,
                y: 100,
                scale: 0.6,
            });

            gsap.set(details, {
                opacity: 0,
                y: 25,
            });

            gsap.set(buttons, {
                opacity: 0,
                y: 50,
                scale: 0.7,
                delay: 0.1,
            });

            // -------------------------
            // Intro animation
            // -------------------------

            const intro = gsap.timeline({
                scrollTrigger: {
                    trigger: about,
                    start: "top 60%",
                    once: true,
                },
            });

            intro
                .to(title, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1.3,
                    ease: "power3.out",
                })
                .to(
                    details,
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.12,
                        ease: "power3.out",
                    },
                    "-=0.45"
                )
                .to(
                    buttons,
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.08,
                        ease: "power3.out",
                    },
                    "-=0.4"
                );

            // -------------------------
            // Exit animation
            // -------------------------

            gsap.to(title, {
                y: -180,
                scale: 0.75,
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: about,
                    start: "35% top",
                    end: "100% top",
                    scrub: 1,
                },
            });
        }, aboutRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={aboutRef}
            id="about"
            className="px-6 py-24 md:px-8 md:py-20"
        >
            {/* Header */}
            <div
                ref={titleRef}
                className="mb-20 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
            >
                <h2 className="font-instrument text-6xl tracking-[-0.04em] md:text-9xl">
                    <LocalizedText id="nav.about" />
                </h2>

                <span className="text-[11px] uppercase tracking-[0.12em]">
                    <LocalizedText id="about.contact" />
                </span>
            </div>

            {/* Content */}
            <div
                className="grid gap-16 sm:px-4 lg:grid-cols-[minmax(0,1fr)_280px] xl:px-16"
            >
                {/* Information */}
                <div
                    ref={infoRef}
                    className="flex flex-col justify-between"
                >
                    <AboutIntro />

                    <div className="mt-16 grid grid-cols-2 gap-4 wrap-anywhere sm:flex sm:gap-16 md:mt-24">
                        <div className="about-detail">
                            <span className="mb-2 block text-[11px] uppercase tracking-[0.12em]">
                                <LocalizedText id="about.locationLabel" />
                            </span>

                            <p className="text-xs uppercase tracking-[0.08em]">
                                <LocalizedText id="about.location" />
                            </p>
                        </div>

                        <div className="about-detail">
                            <span className="mb-2 block text-[11px] uppercase tracking-[0.12em]">
                                <LocalizedText id="about.roleLabel" />
                            </span>

                            <p className="text-xs uppercase tracking-[0.08em]">
                                <LocalizedText id="about.role" />
                            </p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div
                    id="contact"
                    ref={actionsRef}
                    className="flex scroll-mt-12 flex-col gap-3 md:pt-1"
                >
                    <a
                        href="mailto:joseacostanaranjo@hotmail.com"
                        className="about-action flex h-14 items-center justify-between bg-black px-6 text-[11px] uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-transparent hover:text-black"
                    >
                        <span><LocalizedText id="contact.email" /></span>
                        <span>↗</span>
                    </a>

                    <a
                        href="tel:+34620463759"
                        className="about-action flex h-14 items-center justify-between bg-black px-6 text-[11px] uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-transparent hover:text-black"
                    >
                        <span><LocalizedText id="contact.phone" /></span>
                        <span>↗</span>
                    </a>

                    <a
                        href="https://wa.me/34620463759"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="about-action flex h-14 items-center justify-between bg-black px-6 text-[11px] uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-transparent hover:text-black"
                    >
                        <span>WhatsApp</span>
                        <span>↗</span>
                    </a>

                    <a
                        href="/CV_Jose_Acosta.pdf"
                        download="CV_Jose_Acosta.pdf"
                        className="about-action flex h-14 items-center justify-between bg-black px-6 text-[11px] uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-transparent hover:text-black"
                    >
                        <span><LocalizedText id="contact.downloadCV" /></span>
                        <span aria-hidden="true" className="text-lg">↓</span>
                    </a>

                    <button
                        type="button"
                        onClick={() => setSkillsOpen(true)}
                        className="about-action mt-2 flex h-24 items-center justify-between bg-black px-6 text-[11px] uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-transparent hover:text-black"
                    >
                        <span><LocalizedText id="skills.title" /></span>
                        <span className="text-lg">↗</span>
                    </button>
                </div>
            </div>

            {/* Skills Panel */}
            <SkillsPanel
                open={skillsOpen}
                onClose={() => setSkillsOpen(false)}
            />
        </section>
    );
};

export default About;
