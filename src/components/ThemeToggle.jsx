export default function ThemeToggle({ isDark, onToggle }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={onToggle}
            className="flex items-center gap-2 md:gap-3"
        >
            <span className="text-sm font-medium text-ink md:text-base">
                Modo oscuro
            </span>
            <span className="flex h-8 w-14 items-center rounded-full border border-line bg-surface-alt p-1">
                <span
                    aria-hidden="true"
                    className={`size-6 rounded-full bg-brand transition-transform ${isDark ? "translate-x-6" : "translate-x-0"}`}
                />
            </span>
        </button>
    );
}
