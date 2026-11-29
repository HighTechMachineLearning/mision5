import { useEffect, useRef, useState } from "react";

export default function Feature({ title, text, reversed, tinted, children }) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.4 },
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className={tinted ? "bg-surface-alt" : "bg-surface"}>
            <div
                ref={ref}
                className={`mx-auto grid max-w-6xl gap-10 px-gutter py-section md:px-gutter-lg md:py-section-lg lg:grid-cols-2 lg:items-center lg:gap-16 ${isVisible ? "animate-fade-up motion-reduce:animate-none" : "opacity-0 motion-reduce:opacity-100"}`}
            >
                <div className={reversed ? "lg:order-2" : ""}>
                    <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
                        {title}
                    </h2>
                    <p className="mt-4 text-lg text-ink-muted md:text-xl">{text}</p>
                </div>
                <figure
                    aria-hidden="true"
                    className={`mx-auto w-full max-w-xl lg:max-w-none ${reversed ? "lg:order-1" : ""}`}
                >
                    {children}
                </figure>
            </div>
        </section>
    );
}
