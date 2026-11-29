import { useLayoutEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Feature from "./components/Feature.jsx";
import ManageIllustration from "./components/illustrations/ManageIllustration.jsx";
import SearchIllustration from "./components/illustrations/SearchIllustration.jsx";
import SpaceIllustration from "./components/illustrations/SpaceIllustration.jsx";
import FinalCta from "./components/FinalCta.jsx";
import Footer from "./components/Footer.jsx";

const features = [
    {
        id: "manage",
        title: "Gestiona todo a tu manera",
        text: "Crea, renombra y mueve archivos y carpetas con unos pocos toques o clics. Funciona igual en escritorio, tablet y móvil, así tu forma de organizar no cambia de un dispositivo a otro.",
        Illustration: ManageIllustration,
    },
    {
        id: "search",
        title: "Encuentra cualquier cosa al instante",
        text: "Busca en todo el dispositivo o solo dentro de una carpeta y obtén resultados mientras escribes. Ordénalos por nombre, tamaño o fecha para llegar justo a lo que necesitas.",
        Illustration: SearchIllustration,
    },
    {
        id: "space",
        title: "Descubre qué ocupa espacio",
        text: "Mira todos los archivos y carpetas del dispositivo ordenados por tamaño y encuentra de un vistazo qué está llenando tu almacenamiento. Libera espacio sin adivinar.",
        Illustration: SpaceIllustration,
    },
];

export default function App() {
    const [isDark, setIsDark] = useState(
        () => document.documentElement.classList.contains("dark"),
    );

    useLayoutEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    const toggleTheme = () => {
        const next = !isDark;
        setIsDark(next);
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch {
            // Sin localStorage, el toggle funciona pero no se recuerda
        }
    };

    return (
        <div className="min-h-screen bg-surface font-body text-ink">
            <Header isDark={isDark} onToggle={toggleTheme} />
            <main>
                <Hero />
                <div id="funciones">
                    {features.map(({ id, title, text, Illustration }, index) => (
                        <Feature
                            key={id}
                            title={title}
                            text={text}
                            reversed={index % 2 !== 0}
                            tinted={index % 2 === 0}
                        >
                            <Illustration />
                        </Feature>
                    ))}
                </div>
                <FinalCta />
            </main>
            <Footer />
        </div>
    );
}
