const links = [
    { label: "Funciones", href: "#funciones" },
    { label: "Privacidad", href: "#" },
    { label: "Contacto", href: "#" },
];

export default function Footer() {
    return (
        <footer className="border-t border-line bg-surface">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
                <div>
                    <a href="#" className="font-display text-xl font-bold text-ink">
                        EzFile
                    </a>
                    <p className="mt-1 text-sm text-ink-muted">
                        © 2026 EzFile. Todo lo que guardas, a la vista.
                    </p>
                </div>
                <nav aria-label="Pie de página">
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        {links.map(({ label, href }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    className="text-sm font-medium text-ink-muted hover:text-ink md:text-base"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </footer>
    );
}
