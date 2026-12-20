"use client";

import Image, { type StaticImageData } from "next/image";
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface ProjectPreviewProps {
    image: StaticImageData;
    visible: boolean;
}

export interface PreviewOrigin {
    centerX: number;
    centerY: number;
    width: number;
    rotation: number;
}

export interface ProjectPreviewHandle {
    getOrigin: () => PreviewOrigin | null;
    moveTo: (x: number, y: number) => void;
}

const ProjectPreview = forwardRef<ProjectPreviewHandle, ProjectPreviewProps>(
    ({ image, visible }, ref) => {
        const previewRef = useRef<HTMLDivElement>(null);
        const visualRef = useRef<HTMLImageElement>(null);
        const positionRef = useRef<number | null>(null);
        const motionRef = useRef<{
            x: ReturnType<typeof gsap.quickTo>;
            y: ReturnType<typeof gsap.quickTo>;
            rotate: ReturnType<typeof gsap.quickTo>;
        } | null>(null);

        useLayoutEffect(() => {
            const ctx = gsap.context(() => {
                gsap.set(previewRef.current, { xPercent: -50, yPercent: -50 });
                motionRef.current = {
                    x: gsap.quickTo(previewRef.current, "x", { duration: 0.6, ease: "power3.out" }),
                    y: gsap.quickTo(previewRef.current, "y", { duration: 0.6, ease: "power3.out" }),
                    rotate: gsap.quickTo(visualRef.current, "rotation", { duration: 0.6, ease: "power3.out" }),
                };
            });

            return () => {
                motionRef.current = null;
                positionRef.current = null;
                ctx.revert();
            };
        }, []);

        useImperativeHandle(ref, () => ({
            getOrigin: () => {
                const element = visualRef.current;
                if (!visible || !element?.offsetWidth || !element.naturalWidth) return null;

                const bounds = element.getBoundingClientRect();
                return {
                    centerX: bounds.left + bounds.width / 2,
                    centerY: bounds.top + bounds.height / 2,
                    width: element.offsetWidth * Number(gsap.getProperty(element, "scaleX")),
                    rotation: Number(gsap.getProperty(element, "rotation")),
                };
            },
            moveTo: (clientX, clientY) => {
                const motion = motionRef.current;
                const preview = previewRef.current;
                if (!motion || !preview) return;

                // Leave room for the corners when the image tilts.
                const insetX = preview.offsetWidth / 2 + 32;
                const insetY = preview.offsetHeight / 2 + 32;
                const x = gsap.utils.clamp(insetX, document.documentElement.clientWidth - insetX, clientX + 30);
                const y = gsap.utils.clamp(insetY, window.innerHeight - insetY, clientY + 30);

                const previousX = positionRef.current;
                if (previousX === null) {
                    gsap.set(preview, { x, y });
                } else {
                    motion.x(x);
                    motion.y(y);
                }
                motion.rotate(Math.max(-4, Math.min(4, (x - (previousX ?? x)) * 0.04)));
                positionRef.current = x;
            },
        }), [visible]);

        useEffect(() => {
            const tween = gsap.to(visualRef.current, {
                opacity: visible ? 1 : 0,
                scale: visible ? 1 : 0.92,
                duration: visible ? 0.45 : 0.25,
                ease: visible ? "power3.out" : "power2.inOut",
                overwrite: "auto",
            });
            return () => { tween.kill(); };
        }, [visible]);

        return (
            <div
                ref={previewRef}
                aria-hidden="true"
                className="pointer-events-none fixed left-0 top-0 z-50 hidden h-[min(60vh,536px)] w-[min(62vw,714px)] items-center justify-center md:flex"
            >
                <Image
                    ref={visualRef}
                    src={image}
                    alt=""
                    loading={visible ? "eager" : "lazy"}
                    unoptimized
                    className="h-auto max-h-full w-auto max-w-full opacity-0"
                />
            </div>
        );
    }
);

ProjectPreview.displayName = "ProjectPreview";
export default ProjectPreview;
