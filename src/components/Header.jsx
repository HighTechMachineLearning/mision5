import ThemeToggle from "./ThemeToggle.jsx";

export default function Header({ isDark, onToggle }) {
    return (
        <header className="border-b border-line bg-surface">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
                <a href="#" className="font-display text-xl font-bold text-ink">
                    EzFile
                </a>
                <nav className="flex items-center gap-4 md:gap-8">
                    <a
                        href="#funciones"
                        className="text-sm font-medium text-ink-muted hover:text-ink md:text-base"
                    >
                        Funciones
                    </a>
                    <ThemeToggle isDark={isDark} onToggle={onToggle} />
                </nav>
            </div>
        </header>
    );
}
