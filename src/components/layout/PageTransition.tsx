"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PreviewOrigin } from "@/components/ui/ProjectPreview";

gsap.registerPlugin(ScrollTrigger);

interface PendingProject {
    slug: string;
    origin: PreviewOrigin | null;
}

const TransitionContext = createContext<RefObject<PendingProject | null> | null>(null);

export default function PageTransition({ children }: { children: ReactNode }) {
    const pendingRef = useRef<PendingProject | null>(null);
    const pathname = usePathname();

    // Keep the origin across effect remounts, but never replay it on history navigation.
    useEffect(() => {
        if (pendingRef.current && pathname !== `/projects/${pendingRef.current.slug}`) {
            pendingRef.current = null;
        }
    }, [pathname]);

    return <TransitionContext.Provider value={pendingRef}>{children}</TransitionContext.Provider>;
}

export function usePageTransition() {
    const pendingRef = useContext(TransitionContext);
    if (!pendingRef) throw new Error("Missing PageTransition provider");

    return {
        startProjectTransition(slug: string, origin: PreviewOrigin | null = null) {
            pendingRef.current = { slug, origin };
        },
    };
}

export function NextProjectLink({ slug, children }: { slug: string; children: ReactNode }) {
    const { startProjectTransition } = usePageTransition();
    return (
        <Link
            href={`/projects/${slug}`}
            onNavigate={() => startProjectTransition(slug)}
            className="ml-auto flex items-center gap-4 border-t border-black/25 pt-4 text-[11px] uppercase tracking-[0.12em] hover:underline underline-offset-4"
        >
            {children}
            <span aria-hidden="true" className="text-xl leading-none">→</span>
        </Link>
    );
}

export function ProjectStage({ slug, children }: { slug: string; children: ReactNode }) {
    const pendingRef = useContext(TransitionContext);
    const stage = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const container = stage.current;
        const image = container?.querySelector<HTMLImageElement>("[data-project-image]");
        if (!container || !image || pendingRef?.current?.slug !== slug) return;

        const { origin } = pendingRef.current;
        window.scrollTo({ top: 0, behavior: "instant" });
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            const target = image.getBoundingClientRect();
            if (origin && target.width && target.top < window.innerHeight) {
                // Start the real image at the preview's center, size and tilt.
                gsap.from(image, {
                    x: origin.centerX - target.left - target.width / 2,
                    y: origin.centerY - target.top - target.height / 2,
                    scale: origin.width / target.width,
                    rotation: origin.rotation,
                    borderRadius: 0,
                    duration: 1.05,
                    ease: "power3.inOut",
                    clearProps: "transform,borderRadius",
                });
            } else {
                gsap.fromTo(image, {
                    clipPath: "inset(0 100% 0 0 round 8px)",
                }, {
                    clipPath: "inset(0 0% 0 0 round 8px)",
                    duration: 0.95,
                    ease: "power3.inOut",
                    clearProps: "clipPath",
                    scrollTrigger: { trigger: image, start: "top 94%", once: true },
                });
            }

            gsap.from("[data-project-detail]", {
                opacity: 0,
                y: 28,
                duration: 0.72,
                stagger: 0.09,
                delay: origin ? 0.38 : 0.08,
                ease: "power3.out",
                clearProps: "opacity,transform",
            });
        }, container);

        return () => ctx.revert();
    }, [pendingRef, slug]);

    return <div ref={stage} className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>;
}
