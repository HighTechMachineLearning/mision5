import DownloadButton from "./DownloadButton.jsx";
import HeroIllustration from "./illustrations/HeroIllustration.jsx";

export default function Hero() {
    return (
        <section className="bg-surface">
            <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pt-12 text-center md:px-8 md:pt-20 lg:pt-24">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance md:text-6xl lg:text-7xl">
                    Todo lo que guardas, a la vista.
                </h1>
                <p className="mt-6 max-w-2xl text-lg text-ink-muted md:text-xl">
                    Gestor de archivos para escritorio, tablet y móvil. Organiza,
                    encuentra al instante y descubre qué ocupa espacio.
                </p>
                <div className="mt-8 flex w-full justify-center md:mt-10">
                    <DownloadButton />
                </div>
                <p className="mt-4 text-sm text-ink-muted">
                    Para escritorio, tablet y móvil
                </p>
            </div>
            <HeroIllustration />
        </section>
    );
}
