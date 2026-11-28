"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Adapted from GSAP_Portfolio's FadeAnimEffect and ParallaxEffect.
// Scope effects to this page and revert them on unmount or motion preference changes.
export default function PortfolioMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from("[data-hero-reveal]", {
          y: 35,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power2.out",
        });
        root.current
          ?.querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((element) => {
            gsap.from(element, {
              y: 32,
              opacity: 0,
              duration: 0.75,
              ease: "power2.out",
              scrollTrigger: { trigger: element, start: "top 94%", once: true },
            });
          });
        gsap.to("[data-parallax]", {
          y: 70,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".contact-star", {
          rotation: 100,
          ease: "none",
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      },
      root,
    );
    const element = root.current;
    const refreshLayout = () => ScrollTrigger.refresh();
    element?.addEventListener("toggle", refreshLayout, true);
    return () => {
      element?.removeEventListener("toggle", refreshLayout, true);
      media.revert();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
