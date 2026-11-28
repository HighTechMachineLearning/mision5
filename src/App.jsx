import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";

export default function App() {
    const [isDark, setIsDark] = useState(
        () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    );

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    const toggleTheme = () => setIsDark((current) => !current);

    return (
        <div className="min-h-screen bg-surface font-body text-ink">
            <Header isDark={isDark} onToggle={toggleTheme} />
            <p className="bg-surface-alt p-4 text-ink-muted">Contenido provisional</p>
        </div>
    );
}
