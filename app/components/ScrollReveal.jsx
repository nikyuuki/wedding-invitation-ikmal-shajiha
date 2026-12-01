"use client";

import { useEffect, useRef } from "react";

export default function ScrollReveal({ as: Element = "div", children, className = "", ...props }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !("IntersectionObserver" in window)) return;

    element.classList.add("scroll-reveal-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Element ref={elementRef} className={`scroll-reveal ${className}`.trim()} {...props}>
      {children}
    </Element>
  );
}
