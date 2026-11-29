import ThemeToggle from "./ThemeToggle.jsx";
import Logo from "./Logo.jsx";

export default function Header({ isDark, onToggle }) {
    return (
        <header className="border-b border-line bg-surface">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-gutter py-4 md:px-gutter-lg">
                <Logo />
                <div className="flex items-center gap-3 md:gap-8">
                    <nav aria-label="Principal" className="hidden sm:block">
                        <a
                            href="#funciones"
                            className="text-sm font-medium text-ink-muted hover:text-ink md:text-base"
                        >
                            Funciones
                        </a>
                    </nav>
                    <ThemeToggle isDark={isDark} onToggle={onToggle} />
                </div>
            </div>
        </header>
    );
}
