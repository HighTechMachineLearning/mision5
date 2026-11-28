import { useEffect, useState } from "react";

export default function App() {
    const [isDark] = useState(
        () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    );

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    return (
        <div className="min-h-screen bg-surface font-body text-ink">
            <p className="p-4 font-display text-2xl font-bold">EzFile</p>
            <p className="p-4 text-ink-muted">Texto atenuado</p>
            <p className="bg-surface-alt p-4">Superficie alternativa</p>
            <p className="bg-brand p-4 text-on-brand">Marca</p>
        </div>
    );
}
