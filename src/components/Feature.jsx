export default function Feature({ title, text, reversed, tinted, children }) {
    return (
        <section className={tinted ? "bg-surface-alt" : "bg-surface"}>
            <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:items-center lg:gap-16">
                <div className={reversed ? "lg:order-2" : ""}>
                    <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
                        {title}
                    </h2>
                    <p className="mt-4 text-lg text-ink-muted md:text-xl">{text}</p>
                </div>
                <figure aria-hidden="true" className={reversed ? "lg:order-1" : ""}>
                    {children}
                </figure>
            </div>
        </section>
    );
}
